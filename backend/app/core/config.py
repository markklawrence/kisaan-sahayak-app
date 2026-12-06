from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "Kisaan Sahayak API"
    secret_key: str = "development-only-change-me"
    database_url: str = "sqlite:///./kisaan_sahayak.db"
    cors_origins: str = "http://localhost:5173"
    ai_provider: str = "local"
    ai_api_key: str = ""
    ai_model: str = ""
    ai_base_url: str = ""
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def origins(self):
        return [x.strip() for x in self.cors_origins.split(",") if x.strip()]

settings = Settings()
