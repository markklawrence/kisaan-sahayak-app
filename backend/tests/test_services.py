from app.services.advisory import recommend_crops, interpret_soil

def test_recommendations_return_explanations():
    result = recommend_crops({"season":"Rabi","soil_type":"loamy","irrigation":"tube well","ph":7})
    assert result
    assert all("reasons" in item and 0 <= item["score"] <= 100 for item in result)

def test_soil_interpretation_is_cautious():
    text = interpret_soil(7.0, 10, 12, 15)
    assert "units" in text.lower()
