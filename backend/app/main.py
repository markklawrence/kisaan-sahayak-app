from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.db.session import Base, engine
from app.api.routes import auth, platform

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.app_name, version="1.0.0", description="Kisaan Sahayak agricultural assistance API")
app.add_middleware(CORSMiddleware, allow_origins=settings.origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
app.include_router(auth.router, prefix="/api/v1")
app.include_router(platform.router, prefix="/api/v1")

@app.get("/")
def root():
    return {"name":"Kisaan Sahayak API","status":"running","docs":"/docs"}

@app.get("/health")
def health():
    return {"status":"healthy"}
