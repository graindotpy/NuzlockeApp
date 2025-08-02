import { Button } from "@/components/ui/button";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { Link } from "wouter";
import { Moon, Sun, Plus } from "lucide-react";

export function Header() {
  const { darkMode, toggleDarkMode } = useNuzlockeStore();

  return (
    <header className="bg-white dark:bg-gray-900 shadow-lg border-b-4 border-pokemon-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-pokemon-red to-pokemon-blue rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-bold">🐉</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Nuzlocke Tracker</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">AI-Powered Adventure Manager</p>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/">
              <a className="text-pokemon-blue font-medium hover:text-pokemon-red transition-colors">
                Dashboard
              </a>
            </Link>
            <Link href="/team">
              <a className="text-gray-600 dark:text-gray-300 hover:text-pokemon-blue transition-colors">
                Team Builder
              </a>
            </Link>
            <Link href="/encounters">
              <a className="text-gray-600 dark:text-gray-300 hover:text-pokemon-blue transition-colors">
                Encounters
              </a>
            </Link>
            <Link href="/graveyard">
              <a className="text-gray-600 dark:text-gray-300 hover:text-pokemon-blue transition-colors">
                Graveyard
              </a>
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="p-2 rounded-lg"
            >
              {darkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
            
            {/* New Run Button */}
            <Link href="/new">
              <Button className="bg-pokemon-red text-white hover:bg-red-600 flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">New Run</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
