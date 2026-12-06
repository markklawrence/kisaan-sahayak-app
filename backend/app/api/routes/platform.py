from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.api.deps import current_user
from app.models import User, Farm, CropRecord, SoilTest, Reminder
from app.schemas.types import FarmIn, CropIn, SoilIn, ReminderIn, ChatIn
from app.services.advisory import recommend_crops, interpret_soil
from app.services.weather import get_weather
from app.services.assistant import answer
from datetime import date

router = APIRouter(tags=["Platform"])

@router.get("/dashboard")
def dashboard(user: User=Depends(current_user), db: Session=Depends(get_db)):
    farms=db.query(Farm).filter(Farm.owner_id==user.id).all()
    crops=db.query(CropRecord).filter(CropRecord.owner_id==user.id).all()
    reminders=db.query(Reminder).filter(Reminder.owner_id==user.id, Reminder.completed==False).order_by(Reminder.due_date).limit(5).all()
    return {"farms_count":len(farms),"land_acres":round(sum(f.area_acres for f in farms),2),
            "active_crops":len(crops),"upcoming_reminders":[{"id":r.id,"title":r.title,"due_date":r.due_date.isoformat(),"category":r.category} for r in reminders],
            "farms":[{"id":f.id,"name":f.name,"district":f.district,"state":f.state,"area_acres":f.area_acres} for f in farms],
            "crops":[{"id":c.id,"crop_name":c.crop_name,"season":c.season,"growth_stage":c.growth_stage,"area_acres":c.area_acres} for c in crops]}

@router.get("/farms")
def list_farms(user: User=Depends(current_user), db: Session=Depends(get_db)):
    return db.query(Farm).filter(Farm.owner_id==user.id).all()

@router.post("/farms")
def create_farm(data: FarmIn, user: User=Depends(current_user), db: Session=Depends(get_db)):
    farm=Farm(owner_id=user.id,**data.model_dump()); db.add(farm); db.commit(); db.refresh(farm); return farm

@router.delete("/farms/{farm_id}")
def delete_farm(farm_id:int,user:User=Depends(current_user),db:Session=Depends(get_db)):
    farm=db.query(Farm).filter(Farm.id==farm_id,Farm.owner_id==user.id).first()
    if not farm: raise HTTPException(404,"Farm not found")
    db.delete(farm); db.commit(); return {"message":"Farm deleted"}

@router.get("/crop-records")
def list_crops(user:User=Depends(current_user),db:Session=Depends(get_db)):
    return db.query(CropRecord).filter(CropRecord.owner_id==user.id).all()

@router.post("/crop-records")
def create_crop(data:CropIn,user:User=Depends(current_user),db:Session=Depends(get_db)):
    farm=db.query(Farm).filter(Farm.id==data.farm_id,Farm.owner_id==user.id).first()
    if not farm: raise HTTPException(404,"Farm not found")
    crop=CropRecord(owner_id=user.id,**data.model_dump()); db.add(crop); db.commit(); db.refresh(crop); return crop

@router.post("/advisory/recommend")
def crop_advisory(payload:dict,user:User=Depends(current_user)):
    return {"recommendations":recommend_crops(payload),"method":"transparent rule-based matching","disclaimer":"Educational guidance only. Confirm crop choice with local agricultural experts."}

@router.post("/soil/analyze")
def soil_analysis(data:SoilIn,user:User=Depends(current_user),db:Session=Depends(get_db)):
    if data.farm_id and not db.query(Farm).filter(Farm.id==data.farm_id,Farm.owner_id==user.id).first():
        raise HTTPException(404,"Farm not found")
    interpretation=interpret_soil(data.ph,data.nitrogen,data.phosphorus,data.potassium)
    row=SoilTest(owner_id=user.id,farm_id=data.farm_id,ph=data.ph,nitrogen=data.nitrogen,phosphorus=data.phosphorus,potassium=data.potassium,interpretation=interpretation)
    db.add(row);db.commit();db.refresh(row)
    return {"id":row.id,"interpretation":interpretation,"disclaimer":"Not a laboratory diagnosis. Confirm units and local reference ranges."}

@router.get("/soil/history")
def soil_history(user:User=Depends(current_user),db:Session=Depends(get_db)):
    return db.query(SoilTest).filter(SoilTest.owner_id==user.id).order_by(SoilTest.created_at.desc()).all()

@router.get("/weather")
async def weather(location:str=Query(min_length=2),user:User=Depends(current_user)):
    try: return await get_weather(location)
    except Exception as e: raise HTTPException(502, f"Weather provider unavailable: {str(e)}")

@router.get("/mandi/prices")
def mandi_prices(crop:str|None=None,state:str|None=None,user:User=Depends(current_user)):
    return {"records":[],"source":None,"status":"not_configured","message":"No verified mandi data provider is configured. Connect an authorised AGMARKNET/data.gov.in source to display current prices. No sample prices are presented as live data."}

@router.get("/schemes")
def schemes():
    return [
      {"id":"pm-kisan","name":"PM-KISAN","category":"Income support","summary":"Central Sector Scheme providing income support to eligible landholding farmer families, subject to current scheme rules.","official_url":"https://pmkisan.gov.in/","verification":"Verify current eligibility and status on the official portal."},
      {"id":"pmfby","name":"Pradhan Mantri Fasal Bima Yojana","category":"Crop insurance","summary":"Crop insurance scheme. Coverage, notified crops, premium and deadlines depend on state and season notifications.","official_url":"https://pmfby.gov.in/","verification":"Check current state and season notification."},
      {"id":"soil-health-card","name":"Soil Health Card Scheme","category":"Soil health","summary":"Supports soil testing and nutrient-management information for farmers.","official_url":"https://soilhealth.dac.gov.in/","verification":"Contact the local soil testing facility for current services."},
      {"id":"kcc","name":"Kisan Credit Card","category":"Credit","summary":"Institutional credit facility for eligible farmers, subject to lender and scheme conditions.","official_url":"https://www.myscheme.gov.in/","verification":"Confirm current terms with the participating bank."}
    ]

@router.get("/reminders")
def list_reminders(user:User=Depends(current_user),db:Session=Depends(get_db)):
    return db.query(Reminder).filter(Reminder.owner_id==user.id).order_by(Reminder.due_date).all()

@router.post("/reminders")
def create_reminder(data:ReminderIn,user:User=Depends(current_user),db:Session=Depends(get_db)):
    row=Reminder(owner_id=user.id,**data.model_dump());db.add(row);db.commit();db.refresh(row);return row

@router.patch("/reminders/{reminder_id}/complete")
def complete_reminder(reminder_id:int,user:User=Depends(current_user),db:Session=Depends(get_db)):
    row=db.query(Reminder).filter(Reminder.id==reminder_id,Reminder.owner_id==user.id).first()
    if not row: raise HTTPException(404,"Reminder not found")
    row.completed=True;db.commit();return {"message":"Reminder completed"}

@router.post("/assistant/chat")
async def assistant_chat(data:ChatIn,user:User=Depends(current_user)):
    return await answer(data.message)

@router.post("/demo/seed")
def seed_demo(user:User=Depends(current_user),db:Session=Depends(get_db)):
    if db.query(Farm).filter(Farm.owner_id==user.id).first():
        return {"message":"Demo data already exists for this account"}
    farm=Farm(owner_id=user.id,name="Family Farm",area_acres=3.5,state=user.state or "Uttar Pradesh",district=user.district or "Greater Noida",soil_type="Loamy",irrigation="Tube well")
    db.add(farm);db.commit();db.refresh(farm)
    crop=CropRecord(owner_id=user.id,farm_id=farm.id,crop_name="Wheat",variety="Demo variety",area_acres=2.0,season="Rabi",growth_stage="Vegetative")
    reminder=Reminder(owner_id=user.id,title="Review crop irrigation schedule",due_date=date.today(),category="Irrigation")
    db.add_all([crop,reminder]);db.commit()
    return {"message":"Clearly labelled demo records added"}
