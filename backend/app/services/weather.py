import httpx

async def get_weather(location: str):
    async with httpx.AsyncClient(timeout=12) as client:
        geo = await client.get("https://geocoding-api.open-meteo.com/v1/search", params={"name": location, "count": 1, "language": "en", "format": "json"})
        geo.raise_for_status()
        places = geo.json().get("results") or []
        if not places:
            raise ValueError("Location not found. Try a district or city name.")
        place = places[0]
        forecast = await client.get("https://api.open-meteo.com/v1/forecast", params={
            "latitude": place["latitude"], "longitude": place["longitude"],
            "current": "temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code",
            "daily": "temperature_2m_max,temperature_2m_min,precipitation_probability_max",
            "forecast_days": 5, "timezone": "auto"
        })
        forecast.raise_for_status()
        return {"location": f'{place["name"]}, {place.get("admin1","")}', "source":"Open-Meteo",
                "current":forecast.json().get("current"), "daily":forecast.json().get("daily")}
