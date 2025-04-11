
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MenuIcon, User, LogOut, Globe } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { t, currentLanguage, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const routes = [
    { path: "/dashboard", label: "Home" },
    { path: "/upload", label: "Upload Photo" },
    { path: "/schemes", label: "Schemes" },
    { path: "/chatbot", label: "Ask Expert" },
    { path: "/calculator", label: "Calculator" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container flex items-center justify-between h-16 px-4">
        {/* Logo and Title */}
        <div className="flex items-center" onClick={() => navigate("/dashboard")}>
          <div className="w-10 h-10 rounded-full bg-kisaan-primary flex items-center justify-center mr-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="font-bold text-lg cursor-pointer">SmartKisaan</span>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center space-x-1">
          {routes.map((route) => (
            <Button
              key={route.path}
              variant={isActive(route.path) ? "default" : "ghost"}
              onClick={() => navigate(route.path)}
              className={isActive(route.path) ? "bg-kisaan-primary text-white" : ""}
            >
              {route.label}
            </Button>
          ))}
        </nav>

        {/* User and Language - Desktop */}
        <div className="hidden md:flex items-center space-x-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage("en")}>
                <span className={currentLanguage === "en" ? "font-bold" : ""}>English</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("hi")}>
                <span className={currentLanguage === "hi" ? "font-bold" : ""}>हिंदी</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative">
                <User className="h-5 w-5 mr-2" />
                <span className="hidden sm:inline">{user?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => logout()}>
                <LogOut className="mr-2 h-4 w-4" />
                {t('logout')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MenuIcon className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {routes.map((route) => (
                <DropdownMenuItem 
                  key={route.path}
                  onClick={() => navigate(route.path)}
                  className={isActive(route.path) ? "bg-muted" : ""}
                >
                  {route.label}
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem onClick={() => setLanguage(currentLanguage === "en" ? "hi" : "en")}>
                <Globe className="mr-2 h-4 w-4" />
                {currentLanguage === "en" ? "हिंदी" : "English"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => logout()}>
                <LogOut className="mr-2 h-4 w-4" />
                {t('logout')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
