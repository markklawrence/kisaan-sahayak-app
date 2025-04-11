
import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import { Calculator, LineChart, TrendingUp, TrendingDown } from "lucide-react";

// Crop data with default values
const cropsData = {
  wheat: {
    seedCost: 2000,
    fertilizerCost: 5000,
    laborCost: 6000,
    pesticideCost: 1500,
    irrigationCost: 2000,
    averageYield: 20, // quintals per acre
    averagePrice: 2000, // per quintal
  },
  rice: {
    seedCost: 1800,
    fertilizerCost: 6000,
    laborCost: 8000,
    pesticideCost: 2000,
    irrigationCost: 3000,
    averageYield: 25,
    averagePrice: 1900,
  },
  cotton: {
    seedCost: 3000,
    fertilizerCost: 7000,
    laborCost: 10000,
    pesticideCost: 3000,
    irrigationCost: 2500,
    averageYield: 8,
    averagePrice: 6000,
  },
  maize: {
    seedCost: 2200,
    fertilizerCost: 4500,
    laborCost: 5000,
    pesticideCost: 1200,
    irrigationCost: 1800,
    averageYield: 30,
    averagePrice: 1800,
  },
  potato: {
    seedCost: 8000,
    fertilizerCost: 6000,
    laborCost: 7000,
    pesticideCost: 2500,
    irrigationCost: 2000,
    averageYield: 150,
    averagePrice: 1000,
  }
};

type CropType = keyof typeof cropsData;

const ProfitCalculator = () => {
  const { t } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState<CropType>("wheat");
  const [landArea, setLandArea] = useState("1");
  
  // Input costs
  const [seedCost, setSeedCost] = useState(cropsData.wheat.seedCost.toString());
  const [fertilizerCost, setFertilizerCost] = useState(cropsData.wheat.fertilizerCost.toString());
  const [laborCost, setLaborCost] = useState(cropsData.wheat.laborCost.toString());
  const [pesticideCost, setPesticideCost] = useState(cropsData.wheat.pesticideCost.toString());
  const [irrigationCost, setIrrigationCost] = useState(cropsData.wheat.irrigationCost.toString());
  const [otherCosts, setOtherCosts] = useState("0");
  
  // Output variables
  const [yield_, setYield] = useState(cropsData.wheat.averageYield.toString());
  const [sellingPrice, setSellingPrice] = useState(cropsData.wheat.averagePrice.toString());
  
  // Result variables
  const [calculationDone, setCalculationDone] = useState(false);
  const [totalCost, setTotalCost] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [profitLoss, setProfitLoss] = useState(0);
  const [roi, setROI] = useState(0);
  
  // Handle crop selection change
  const handleCropChange = (value: string) => {
    const crop = value as CropType;
    setSelectedCrop(crop);
    
    // Update default values based on selected crop
    setSeedCost(cropsData[crop].seedCost.toString());
    setFertilizerCost(cropsData[crop].fertilizerCost.toString());
    setLaborCost(cropsData[crop].laborCost.toString());
    setPesticideCost(cropsData[crop].pesticideCost.toString());
    setIrrigationCost(cropsData[crop].irrigationCost.toString());
    setYield(cropsData[crop].averageYield.toString());
    setSellingPrice(cropsData[crop].averagePrice.toString());
    
    // Reset calculation
    setCalculationDone(false);
  };
  
  // Calculate profit
  const calculateProfit = () => {
    // Parse input values
    const area = parseFloat(landArea) || 1;
    const seed = parseFloat(seedCost) * area || 0;
    const fertilizer = parseFloat(fertilizerCost) * area || 0;
    const labor = parseFloat(laborCost) * area || 0;
    const pesticide = parseFloat(pesticideCost) * area || 0;
    const irrigation = parseFloat(irrigationCost) * area || 0;
    const other = parseFloat(otherCosts) || 0;
    
    const yieldValue = parseFloat(yield_) * area || 0;
    const price = parseFloat(sellingPrice) || 0;
    
    // Calculate totals
    const costTotal = seed + fertilizer + labor + pesticide + irrigation + other;
    const revenueTotal = yieldValue * price;
    const profit = revenueTotal - costTotal;
    const roiValue = costTotal > 0 ? (profit / costTotal) * 100 : 0;
    
    // Update state
    setTotalCost(costTotal);
    setTotalRevenue(revenueTotal);
    setProfitLoss(profit);
    setROI(roiValue);
    setCalculationDone(true);
  };
  
  // Reset the form
  const resetForm = () => {
    handleCropChange(selectedCrop);
    setLandArea("1");
    setOtherCosts("0");
    setCalculationDone(false);
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container px-4 py-6">
        <h1 className="text-2xl font-bold mb-2">{t('calculator')}</h1>
        <p className="text-gray-600 mb-6">
          Calculate your farming costs, revenue, and profit
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="h-5 w-5 mr-2" />
                  Profit Calculator
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="basic" className="w-full">
                  <TabsList className="grid grid-cols-3 mb-4">
                    <TabsTrigger value="basic">Crop Info</TabsTrigger>
                    <TabsTrigger value="costs">Input Costs</TabsTrigger>
                    <TabsTrigger value="revenue">Revenue</TabsTrigger>
                  </TabsList>
                  
                  {/* Basic Info Tab */}
                  <TabsContent value="basic" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="crop">Select Crop</Label>
                        <Select value={selectedCrop} onValueChange={handleCropChange}>
                          <SelectTrigger id="crop">
                            <SelectValue placeholder="Select a crop" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.keys(cropsData).map((crop) => (
                              <SelectItem key={crop} value={crop}>
                                {crop.charAt(0).toUpperCase() + crop.slice(1)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="land-area">Land Area (Acres)</Label>
                        <Input
                          id="land-area"
                          type="number"
                          min="0.1"
                          step="0.1"
                          value={landArea}
                          onChange={(e) => setLandArea(e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="mt-6 flex justify-end">
                      <Button onClick={() => document.getElementById("costs-tab")?.click()}>
                        Next: Input Costs
                      </Button>
                    </div>
                  </TabsContent>
                  
                  {/* Costs Tab */}
                  <TabsContent value="costs" className="space-y-4" id="costs-tab">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="seed-cost">Seed Cost (₹/Acre)</Label>
                        <Input
                          id="seed-cost"
                          type="number"
                          min="0"
                          value={seedCost}
                          onChange={(e) => setSeedCost(e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="fertilizer-cost">Fertilizer Cost (₹/Acre)</Label>
                        <Input
                          id="fertilizer-cost"
                          type="number"
                          min="0"
                          value={fertilizerCost}
                          onChange={(e) => setFertilizerCost(e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="labor-cost">Labor Cost (₹/Acre)</Label>
                        <Input
                          id="labor-cost"
                          type="number"
                          min="0"
                          value={laborCost}
                          onChange={(e) => setLaborCost(e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="pesticide-cost">Pesticide Cost (₹/Acre)</Label>
                        <Input
                          id="pesticide-cost"
                          type="number"
                          min="0"
                          value={pesticideCost}
                          onChange={(e) => setPesticideCost(e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="irrigation-cost">Irrigation Cost (₹/Acre)</Label>
                        <Input
                          id="irrigation-cost"
                          type="number"
                          min="0"
                          value={irrigationCost}
                          onChange={(e) => setIrrigationCost(e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="other-costs">Other Costs (₹)</Label>
                        <Input
                          id="other-costs"
                          type="number"
                          min="0"
                          value={otherCosts}
                          onChange={(e) => setOtherCosts(e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="mt-6 flex justify-between">
                      <Button variant="outline" onClick={() => document.getElementById("basic-tab")?.click()}>
                        Back
                      </Button>
                      <Button onClick={() => document.getElementById("revenue-tab")?.click()}>
                        Next: Revenue
                      </Button>
                    </div>
                  </TabsContent>
                  
                  {/* Revenue Tab */}
                  <TabsContent value="revenue" className="space-y-4" id="revenue-tab">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="yield">Expected Yield (Quintals/Acre)</Label>
                        <Input
                          id="yield"
                          type="number"
                          min="0"
                          step="0.1"
                          value={yield_}
                          onChange={(e) => setYield(e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="selling-price">Expected Selling Price (₹/Quintal)</Label>
                        <Input
                          id="selling-price"
                          type="number"
                          min="0"
                          value={sellingPrice}
                          onChange={(e) => setSellingPrice(e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="mt-6 flex justify-between">
                      <Button variant="outline" onClick={() => document.getElementById("costs-tab")?.click()}>
                        Back
                      </Button>
                      <div className="space-x-2">
                        <Button variant="outline" onClick={resetForm}>
                          Reset
                        </Button>
                        <Button className="btn-primary" onClick={calculateProfit}>
                          Calculate
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
          
          {/* Results Panel */}
          <div className="lg:col-span-1">
            <Card className={`transition-all ${calculationDone ? 'border-kisaan-primary' : ''}`}>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <LineChart className="h-5 w-5 mr-2" />
                  Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!calculationDone ? (
                  <div className="text-center py-12 text-gray-400">
                    <Calculator className="h-12 w-12 mx-auto mb-4" />
                    <p>Fill in the details and click Calculate to see results</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Total Cost:</span>
                        <span className="font-medium">₹{totalCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Total Revenue:</span>
                        <span className="font-medium">₹{totalRevenue.toLocaleString()}</span>
                      </div>
                      
                      <div className="h-px bg-gray-200 my-2"></div>
                      
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Net Profit/Loss:</span>
                        <span className={`font-bold ${profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ₹{profitLoss.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Return on Investment:</span>
                        <span className={`font-bold ${roi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {roi.toFixed(2)}%
                        </span>
                      </div>
                      <div className="flex items-center">
                        {roi >= 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-2" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-2" />
                        )}
                        <span className="text-sm text-gray-500">
                          {roi >= 0
                            ? `For every ₹100 invested, you earn ₹${roi.toFixed(2)} as profit`
                            : `For every ₹100 invested, you lose ₹${Math.abs(roi).toFixed(2)}`}
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-medium mb-2">Breakdown</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Seed Cost:</span>
                          <span>₹{(parseFloat(seedCost) * parseFloat(landArea)).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Fertilizer Cost:</span>
                          <span>₹{(parseFloat(fertilizerCost) * parseFloat(landArea)).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Labor Cost:</span>
                          <span>₹{(parseFloat(laborCost) * parseFloat(landArea)).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Pesticide Cost:</span>
                          <span>₹{(parseFloat(pesticideCost) * parseFloat(landArea)).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Irrigation Cost:</span>
                          <span>₹{(parseFloat(irrigationCost) * parseFloat(landArea)).toLocaleString()}</span>
                        </div>
                        {parseFloat(otherCosts) > 0 && (
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Other Costs:</span>
                            <span>₹{parseFloat(otherCosts).toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <Button className="w-full" variant="outline" onClick={resetForm}>
                      Reset Calculator
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfitCalculator;
