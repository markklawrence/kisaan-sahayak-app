from datetime import date
from pydantic import BaseModel, EmailStr, ConfigDict, Field

class RegisterIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str
    password: str = Field(min_length=8)
    state: str = ""
    district: str = ""

class LoginIn(BaseModel):
    email: str
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: str
    state: str
    district: str
    model_config = ConfigDict(from_attributes=True)

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

class FarmIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    area_acres: float = Field(gt=0, le=100000)
    state: str
    district: str
    village: str = ""
    soil_type: str = "Unknown"
    irrigation: str = "Unknown"

class CropIn(BaseModel):
    farm_id: int
    crop_name: str
    variety: str = ""
    area_acres: float = Field(gt=0)
    season: str
    sowing_date: date | None = None
    expected_harvest: date | None = None
    growth_stage: str = "Planning"
    notes: str = ""

class SoilIn(BaseModel):
    ph: float = Field(ge=0, le=14)
    nitrogen: float = Field(ge=0)
    phosphorus: float = Field(ge=0)
    potassium: float = Field(ge=0)
    farm_id: int | None = None

class ReminderIn(BaseModel):
    title: str
    due_date: date
    category: str = "General"

class ChatIn(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
