
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import { Camera, Upload, X } from "lucide-react";

const PhotoUpload = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          setImage(reader.result as string);
          setResult(null);
        };
        reader.readAsDataURL(file);
      } else {
        toast({
          variant: "destructive",
          title: "Invalid file type",
          description: "Please select an image file",
        });
      }
    }
  };
  
  const handleCameraClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleUploadClick = () => {
    setAnalyzing(true);
    
    // Simulate analysis with timeout
    setTimeout(() => {
      setAnalyzing(false);
      
      // Mock result data
      setResult({
        disease: "Leaf Rust",
        confidence: 87,
        description: "Leaf rust is a fungal disease that affects wheat and other cereal crops. It appears as orange-brown, raised pustules on leaves.",
        treatment: "Apply a foliar fungicide containing propiconazole, azoxystrobin, or pyraclostrobin. Ensure proper crop rotation with non-host crops for the next season.",
        preventionTips: [
          "Plant rust-resistant varieties",
          "Implement crop rotation",
          "Apply fungicides early",
          "Maintain proper plant spacing"
        ]
      });
      
      toast({
        title: "Analysis complete",
        description: "We've detected potential issues with your crop",
      });
    }, 2000);
  };
  
  const handleClearImage = () => {
    setImage(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">{t('uploadPhoto')}</h1>
        
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center">
              {!image ? (
                <div 
                  className="w-full h-64 bg-gray-100 rounded-lg flex flex-col items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 hover:border-kisaan-primary transition-colors"
                  onClick={handleCameraClick}
                >
                  <Camera className="w-12 h-12 text-gray-400 mb-2" />
                  <p className="text-gray-500">Tap to take a photo or select from gallery</p>
                  <input 
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </div>
              ) : (
                <div className="relative w-full">
                  <img 
                    src={image} 
                    alt="Selected crop" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={handleClearImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
              
              {image && !result && (
                <Button
                  className="mt-4 btn-primary"
                  onClick={handleUploadClick}
                  disabled={analyzing}
                >
                  {analyzing ? (
                    <>
                      <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Analyze Image
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
        
        {result && (
          <Card className="border-l-4 border-l-kisaan-accent animate-fade-in">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{result.disease}</h3>
                  <span className="bg-kisaan-accent text-white text-sm px-3 py-1 rounded-full">
                    {result.confidence}% Confidence
                  </span>
                </div>
                
                <p className="text-gray-700">{result.description}</p>
                
                <div>
                  <h4 className="font-medium mb-2">Recommended Treatment:</h4>
                  <p className="text-gray-700">{result.treatment}</p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Prevention Tips:</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {result.preventionTips.map((tip: string, index: number) => (
                      <li key={index} className="text-gray-700">{tip}</li>
                    ))}
                  </ul>
                </div>
                
                <Button className="w-full btn-primary mt-2" onClick={() => navigate("/chatbot")}>
                  Ask Expert for More Advice
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default PhotoUpload;
