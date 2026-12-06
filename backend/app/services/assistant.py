from app.core.config import settings
import httpx

FAQ = {
 "wheat": "Wheat is commonly grown in the Rabi season in many parts of India. Variety, sowing window and irrigation should be selected for your district with local agricultural guidance.",
 "soil": "A soil test helps understand pH and nutrient status. Use a recognised soil-testing laboratory and interpret N-P-K values with their units and local reference ranges.",
 "irrigation": "Irrigation timing depends on crop stage, soil texture, rainfall and local conditions. Avoid applying water solely from a generic calendar.",
 "scheme": "For government scheme eligibility and current benefits, verify the latest notification on the official ministry or scheme portal."
}

async def answer(message: str):
    if settings.ai_provider.lower() not in ("", "local") and settings.ai_api_key and settings.ai_base_url and settings.ai_model:
        url = settings.ai_base_url.rstrip("/") + "/chat/completions"
        headers = {"Authorization": f"Bearer {settings.ai_api_key}"}
        body = {"model":settings.ai_model,"messages":[
            {"role":"system","content":"You are an agricultural information assistant for Indian farmers. Be cautious, do not invent scheme eligibility or chemical dosage. Encourage local expert verification."},
            {"role":"user","content":message}
        ]}
        try:
            async with httpx.AsyncClient(timeout=25) as client:
                r=await client.post(url,headers=headers,json=body); r.raise_for_status()
                return {"answer":r.json()["choices"][0]["message"]["content"],"mode":"configured AI provider"}
        except Exception:
            pass
    low=message.lower()
    for key, value in FAQ.items():
        if key in low:
            return {"answer":value,"mode":"local FAQ fallback"}
    return {"answer":"I can help with general crop planning, soil testing, irrigation and scheme information. Please include your crop, district, season and the specific issue. This response is from the local FAQ fallback, not an AI model.","mode":"local FAQ fallback"}
