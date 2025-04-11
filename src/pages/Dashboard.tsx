import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardCard from "@/components/DashboardCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import { Cloud, Droplet, Wind, Thermometer } from "lucide-react";

// Dummy data for the dashboard
const weatherData = {
  temperature: "32°C",
  humidity: "65%",
  rainfall: "0 mm",
  forecast: [
    { day: "Today", temp: "32°C", icon: "sun" },
    { day: "Tomorrow", temp: "30°C", icon: "cloud-sun" },
    { day: "Wednesday", temp: "29°C", icon: "cloud" },
  ],
};

const diseaseAlerts = [
  {
    id: 1,
    name: "Wheat Rust",
    severity: "High",
    region: "Punjab",
    date: "2023-04-10",
  },
  {
    id: 2,
    name: "Rice Blast",
    severity: "Medium",
    region: "Haryana",
    date: "2023-04-08",
  },
  {
    id: 3,
    name: "Cotton Bollworm",
    severity: "Low",
    region: "Gujarat",
    date: "2023-04-05",
  },
];

const marketPrices = [
  { crop: "Wheat", price: "₹2,015/q", change: "+15", location: "Ludhiana" },
  { crop: "Paddy", price: "₹1,868/q", change: "-22", location: "Karnal" },
  { crop: "Cotton", price: "₹6,280/q", change: "+120", location: "Bathinda" },
  { crop: "Maize", price: "₹1,175/q", change: "+25", location: "Jalandhar" },
];

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  // Check online status
  useEffect(() => {
    const handleStatusChange = () => {
      const condition = navigator.onLine;
      setIsOffline(!condition);
      
      if (!condition) {
        toast({
          title: "You are offline",
          description: "Some features may not be available",
          variant: "destructive",
        });
      } else {
        toast({
          title: "You are back online",
          description: "All features are now available",
        });
      }
    };

    window.addEventListener("online", handleStatusChange);
    window.addEventListener("offline", handleStatusChange);

    return () => {
      window.removeEventListener("online", handleStatusChange);
      window.removeEventListener("offline", handleStatusChange);
    };
  }, [toast]);

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Main Content */}
      <main className="container px-4 py-6">
        {/* Welcome Message */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {t('welcomeBack')}, {user?.name}!
          </h1>
          <p className="text-gray-600">{user?.location}</p>
          
          {isOffline && (
            <div className="mt-2 p-2 bg-amber-100 text-amber-800 text-sm rounded-md">
              You are currently offline. Some features may be limited.
            </div>
          )}
        </div>

        {/* Dashboard Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Weather Card */}
          <DashboardCard
            title={t('weather')}
            icon={<Cloud className="h-5 w-5" />}
            onClick={() => navigate('/weather')}
          >
            <div className="flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center">
                  <Thermometer className="h-5 w-5 mr-2 text-kisaan-accent" />
                  <span className="font-medium">{t('temperature')}: {weatherData.temperature}</span>
                </div>
                <div className="flex items-center">
                  <Droplet className="h-5 w-5 mr-2 text-blue-500" />
                  <span className="font-medium">{t('humidity')}: {weatherData.humidity}</span>
                </div>
              </div>
              <div className="flex items-center">
                <Wind className="h-5 w-5 mr-2 text-blue-400" />
                <span className="font-medium">{t('rainfall')}: {weatherData.rainfall}</span>
              </div>
            </div>
          </DashboardCard>

          {/* Soil Health Card */}
          <DashboardCard
            title={t('soil')}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v2m8-2v2M3 10h18M3 14h18M3 18h18M3 6h18M3 22h18" />
              </svg>
            }
            onClick={() => navigate('/soil')}
          >
            <p className="text-gray-600 mb-3">Soil health monitoring coming soon...</p>
            <Button variant="outline" size="sm" onClick={() => navigate('/soil')} className="mt-2">
              Check Details
            </Button>
          </DashboardCard>

          {/* Disease Alerts Card */}
          <DashboardCard
            title={t('diseases')}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            }
            onClick={() => navigate('/alerts')}
          >
            <h4 className="text-sm font-medium mb-2">{t('alertsNearby')}</h4>
            <ul className="space-y-2">
              {diseaseAlerts.slice(0, 2).map(alert => (
                <li key={alert.id} className="flex justify-between">
                  <span>{alert.name}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    alert.severity === 'High' 
                      ? 'bg-red-100 text-red-800' 
                      : alert.severity === 'Medium' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-green-100 text-green-800'
                  }`}>
                    {alert.severity}
                  </span>
                </li>
              ))}
            </ul>
            <Button variant="outline" size="sm" onClick={() => navigate('/alerts')} className="mt-3 w-full">
              View All
            </Button>
          </DashboardCard>

          {/* Market Prices Card */}
          <DashboardCard
            title={t('market')}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
              </svg>
            }
            onClick={() => navigate('/market')}
          >
            <Tabs defaultValue="wheat" className="w-full">
              <TabsList className="grid grid-cols-3 mb-2">
                <TabsTrigger value="wheat">Wheat</TabsTrigger>
                <TabsTrigger value="paddy">Paddy</TabsTrigger>
                <TabsTrigger value="cotton">Cotton</TabsTrigger>
              </TabsList>
              {['wheat', 'paddy', 'cotton'].map((crop, index) => (
                <TabsContent key={crop} value={crop} className="mt-0">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{marketPrices[index].price}</p>
                      <p className="text-xs text-gray-500">{marketPrices[index].location}</p>
                    </div>
                    <div className={`text-sm ${parseInt(marketPrices[index].change) > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {parseInt(marketPrices[index].change) > 0 ? '+' : ''}{marketPrices[index].change}
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
            <Button variant="outline" size="sm" onClick={() => navigate('/market')} className="mt-3 w-full">
              See All Prices
            </Button>
          </DashboardCard>
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <Button 
            onClick={() => navigate('/upload')} 
            variant="outline"
            className="flex flex-col h-24 items-center justify-center gap-2 border-2 hover:border-kisaan-primary"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-kisaan-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span className="text-sm">{t('uploadPhoto')}</span>
          </Button>
          
          <Button 
            onClick={() => navigate('/schemes')} 
            variant="outline"
            className="flex flex-col h-24 items-center justify-center gap-2 border-2 hover:border-kisaan-primary"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-kisaan-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span className="text-sm">{t('schemes')}</span>
          </Button>
          
          <Button 
            onClick={() => navigate('/chatbot')} 
            variant="outline"
            className="flex flex-col h-24 items-center justify-center gap-2 border-2 hover:border-kisaan-primary"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-kisaan-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            <span className="text-sm">{t('chatbot')}</span>
          </Button>
          
          <Button 
            onClick={() => navigate('/calculator')} 
            variant="outline"
            className="flex flex-col h-24 items-center justify-center gap-2 border-2 hover:border-kisaan-primary"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-kisaan-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
              <line x1="12" y1="10" x2="16" y2="10" />
              <line x1="12" y1="14" x2="16" y2="14" />
              <line x1="12" y1="18" x2="16" y2="18" />
              <line x1="8" y1="10" x2="8" y2="10" />
              <line x1="8" y1="14" x2="8" y2="14" />
              <line x1="8" y1="18" x2="8" y2="18" />
            </svg>
            <span className="text-sm">{t('calculator')}</span>
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
