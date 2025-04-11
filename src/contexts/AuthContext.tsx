
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { useToast } from "@/components/ui/use-toast";

type UserType = {
  id: string;
  email: string;
  name: string;
  location: string;
  language: 'en' | 'hi';
} | null;

interface AuthContextType {
  user: UserType;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserType>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Simulate login
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    // Simulate API call
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        // Basic validation
        if (email && password.length >= 6) {
          // Mock user data
          const userData = {
            id: '1',
            email,
            name: 'Raj Kumar',
            location: 'Punjab, India',
            language: 'en' as const,
          };
          
          setUser(userData);
          localStorage.setItem('smartKisaanUser', JSON.stringify(userData));
          toast({
            title: "Login successful",
            description: "Welcome back to SmartKisaan!",
          });
          setIsLoading(false);
          resolve(true);
        } else {
          toast({
            variant: "destructive",
            title: "Login failed",
            description: "Invalid email or password",
          });
          setIsLoading(false);
          resolve(false);
        }
      }, 1000);
    });
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('smartKisaanUser');
    toast({
      title: "Logout successful",
      description: "You have been logged out",
    });
  };
  
  // Check for stored user on mount
  React.useEffect(() => {
    const storedUser = localStorage.getItem('smartKisaanUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isLoading,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
