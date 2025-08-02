import { Button } from "@/components/ui/button";
import { Home, Users, Plus, Sword } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { EncounterModal } from "@/components/ui/encounter-modal";

export function MobileNav() {
  const [location] = useLocation();
  const [showEncounterModal, setShowEncounterModal] = useState(false);

  const navItems = [
    { path: "/", icon: Home, label: "Dashboard" },
    { path: "/team", icon: Users, label: "Team" },
    { path: "/encounters", icon: Sword, label: "Battles" },
  ];

  return (
    <>
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-4 py-2 z-50">
        <div className="flex items-center justify-around">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <Button
                variant="ghost"
                size="sm"
                className={`flex flex-col items-center space-y-1 p-2 ${
                  location === item.path 
                    ? "text-pokemon-blue" 
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </Button>
            </Link>
          ))}
          
          <Button
            variant="ghost"
            size="sm"
            className="flex flex-col items-center space-y-1 p-2 text-gray-500 dark:text-gray-400"
            onClick={() => setShowEncounterModal(true)}
          >
            <Plus className="h-5 w-5" />
            <span className="text-xs">Add</span>
          </Button>
        </div>
      </nav>
      
      <EncounterModal 
        open={showEncounterModal} 
        onClose={() => setShowEncounterModal(false)} 
      />
    </>
  );
}
