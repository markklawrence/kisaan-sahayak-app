
import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import { Search, Filter, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// Dummy government schemes data
const schemes = [
  {
    id: 1,
    name: "PM Kisan Samman Nidhi",
    description: "Direct income support of ₹6,000 per year to eligible farmer families",
    eligibility: "All landholding farmers' families with cultivable land",
    deadline: "30 April 2023",
    benefits: "Financial assistance of ₹6,000 per year in three equal installments",
    documents: ["Aadhaar Card", "Land Records", "Bank Account Details"]
  },
  {
    id: 2,
    name: "Pradhan Mantri Fasal Bima Yojana",
    description: "Crop insurance scheme providing financial support to farmers in case of crop damage",
    eligibility: "All farmers growing notified crops in notified areas",
    deadline: "Ongoing",
    benefits: "Risk coverage from pre-sowing to post-harvest losses due to natural calamities",
    documents: ["Aadhaar Card", "Land Records", "Bank Account Details", "Sowing Certificate"]
  },
  {
    id: 3,
    name: "PM Krishi Sinchai Yojana",
    description: "Provides irrigation facilities to farmers and improves water use efficiency",
    eligibility: "All farmers in need of irrigation support",
    deadline: "Ongoing",
    benefits: "Improved irrigation, water distribution and better water management",
    documents: ["Aadhaar Card", "Land Records", "Bank Account Details", "Water Source Details"]
  },
  {
    id: 4,
    name: "Agricultural Infrastructure Fund",
    description: "Financing facility for investment in post-harvest management infrastructure",
    eligibility: "Farmers, FPOs, PACS, Marketing Cooperative Societies, etc.",
    deadline: "31 March 2023",
    benefits: "Interest subvention and credit guarantee support for post-harvest infrastructure",
    documents: ["Aadhaar Card", "Business Plan", "Bank Account Details", "Organization Registration"]
  },
  {
    id: 5,
    name: "Kisan Credit Card",
    description: "Credit service for farmers to purchase agricultural inputs and draw cash",
    eligibility: "All farmers, tenant farmers, sharecroppers and SHG farmers",
    deadline: "Ongoing",
    benefits: "Affordable short-term loans for cultivation expenses and term loans for agriculture investments",
    documents: ["Aadhaar Card", "Land Records", "Bank Account Details", "Passport Size Photo"]
  }
];

const GovernmentSchemes = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedScheme, setSelectedScheme] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
  
  const filteredSchemes = schemes.filter(
    scheme => scheme.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleSchemeClick = (scheme: any) => {
    setSelectedScheme(scheme);
    setIsDialogOpen(true);
  };
  
  const handleApplyClick = () => {
    setIsDialogOpen(false);
    setIsApplyDialogOpen(true);
  };
  
  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplyDialogOpen(false);
    toast({
      title: "Application submitted",
      description: `Your application for ${selectedScheme?.name} has been submitted successfully!`,
    });
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container px-4 py-6">
        <h1 className="text-2xl font-bold mb-4">{t('schemes')}</h1>
        <p className="text-gray-600 mb-6">
          Explore and apply for various government schemes available for farmers
        </p>
        
        {/* Search and Filter */}
        <div className="flex items-center mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search schemes..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="ml-2" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Schemes List */}
        <div className="space-y-4">
          {filteredSchemes.length > 0 ? (
            filteredSchemes.map((scheme) => (
              <Card 
                key={scheme.id}
                className="hover:border-kisaan-primary cursor-pointer transition-all"
                onClick={() => handleSchemeClick(scheme)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{scheme.name}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {scheme.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="pt-0 flex justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      Deadline: <span className="text-kisaan-primary">{scheme.deadline}</span>
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No schemes found matching your search</p>
              <Button 
                variant="link" 
                onClick={() => setSearchTerm("")}
                className="mt-2"
              >
                Clear search
              </Button>
            </div>
          )}
        </div>
        
        {/* Scheme Details Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{selectedScheme?.name}</DialogTitle>
              <DialogDescription>
                {selectedScheme?.description}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div>
                <h4 className="text-sm font-medium mb-1">Eligibility:</h4>
                <p className="text-sm text-gray-600">{selectedScheme?.eligibility}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-1">Benefits:</h4>
                <p className="text-sm text-gray-600">{selectedScheme?.benefits}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-1">Required Documents:</h4>
                <ul className="list-disc list-inside text-sm text-gray-600">
                  {selectedScheme?.documents.map((doc: string, index: number) => (
                    <li key={index}>{doc}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-1">Last Date to Apply:</h4>
                <p className="text-sm text-red-500 font-medium">{selectedScheme?.deadline}</p>
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Close
              </Button>
              <Button onClick={handleApplyClick} className="btn-primary">
                {t('apply')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        
        {/* Apply Dialog */}
        <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Apply for {selectedScheme?.name}</DialogTitle>
              <DialogDescription>
                Fill in the required details to apply for this scheme.
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmitApplication}>
              <div className="space-y-4 py-4">
                <div>
                  <label htmlFor="fullname" className="text-sm font-medium block mb-1">
                    Full Name
                  </label>
                  <Input id="fullname" placeholder="Enter your full name" required />
                </div>
                
                <div>
                  <label htmlFor="aadhaar" className="text-sm font-medium block mb-1">
                    Aadhaar Number
                  </label>
                  <Input id="aadhaar" placeholder="XXXX XXXX XXXX" required />
                </div>
                
                <div>
                  <label htmlFor="landArea" className="text-sm font-medium block mb-1">
                    Land Area (in acres)
                  </label>
                  <Input id="landArea" type="number" placeholder="e.g. 5" required />
                </div>
                
                <div>
                  <label htmlFor="bankAccount" className="text-sm font-medium block mb-1">
                    Bank Account Number
                  </label>
                  <Input id="bankAccount" placeholder="Enter your bank account number" required />
                </div>
              </div>
              
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsApplyDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="btn-primary">
                  Submit Application
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default GovernmentSchemes;
