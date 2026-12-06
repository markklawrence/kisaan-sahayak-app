def recommend_crops(payload: dict) -> list[dict]:
    soil = (payload.get("soil_type") or "").lower()
    season = (payload.get("season") or "").lower()
    irrigation = (payload.get("irrigation") or "").lower()
    ph = payload.get("ph")
    candidates = [
        {"crop":"Wheat","seasons":["rabi"],"soils":["loamy","clay loam","alluvial"],"water":"medium","duration":"110–150 days"},
        {"crop":"Rice","seasons":["kharif"],"soils":["clay","clay loam","alluvial"],"water":"high","duration":"120–150 days"},
        {"crop":"Mustard","seasons":["rabi"],"soils":["sandy loam","loamy","alluvial"],"water":"low","duration":"100–140 days"},
        {"crop":"Maize","seasons":["kharif","rabi"],"soils":["loamy","sandy loam","alluvial"],"water":"medium","duration":"90–120 days"},
        {"crop":"Chickpea","seasons":["rabi"],"soils":["loamy","sandy loam","black"],"water":"low","duration":"90–120 days"},
    ]
    results=[]
    for item in candidates:
        score=45
        reasons=[]
        if season in item["seasons"]:
            score += 25; reasons.append(f"commonly cultivated in the {season} season")
        if any(s in soil for s in item["soils"]):
            score += 20; reasons.append("soil type is a broad match")
        if item["water"] == "low" and ("rainfed" in irrigation or "limited" in irrigation):
            score += 8; reasons.append("relatively lower water demand")
        elif item["water"] == "high" and ("canal" in irrigation or "tube" in irrigation):
            score += 5; reasons.append("irrigation may be available")
        if ph is not None and 6.0 <= ph <= 7.8:
            score += 2; reasons.append("reported pH is within a broad range")
        results.append({**item,"score":min(score,95),"reasons":reasons or ["general starter recommendation; confirm locally"]})
    return sorted(results,key=lambda x:x["score"],reverse=True)

def interpret_soil(ph, nitrogen, phosphorus, potassium):
    notes=[]
    if ph < 5.5: notes.append("The reported pH is acidic; ask a soil laboratory or extension officer about suitable amendments.")
    elif ph > 8.0: notes.append("The reported pH is alkaline; check local soil-test guidance before choosing amendments.")
    else: notes.append("The reported pH is within a broad near-neutral range.")
    notes.append("N, P and K values are stored as entered. Their interpretation requires units and locally applicable laboratory reference ranges.")
    return " ".join(notes)
