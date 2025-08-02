import { Button } from "@/components/ui/button";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { Plus, Users, Sword, Cross } from "lucide-react";
import { Link } from "wouter";

export function Sidebar() {
  const { currentRun, getTeamSize, getTotalCaught, getGraveyardCount } = useNuzlockeStore();

  if (!currentRun) return null;

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-80 lg:fixed lg:inset-y-0 lg:pt-16 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Current Run Status */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Current Run</h2>
            <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-medium rounded-full">
              Active
            </span>
          </div>
          <div className="bg-gradient-to-r from-pokemon-blue to-pokemon-red p-4 rounded-xl text-white">
            <h3 className="font-bold text-lg">{currentRun.name}</h3>
            <p className="text-sm opacity-90">{currentRun.game}</p>
            <div className="flex items-center mt-3 space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{currentRun.badges}</div>
                <div className="text-xs opacity-75">Badges</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{getTeamSize()}</div>
                <div className="text-xs opacity-75">Team</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{getTotalCaught()}</div>
                <div className="text-xs opacity-75">Caught</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
            Quick Actions
          </h3>
          <div className="space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start space-x-3 p-3"
              onClick={() => {/* TODO: Open encounter modal */}}
            >
              <Plus className="h-4 w-4 text-pokemon-blue" />
              <span className="text-sm font-medium">Add Encounter</span>
            </Button>
            
            <Link href="/team">
              <Button variant="ghost" className="w-full justify-start space-x-3 p-3">
                <Users className="h-4 w-4 text-electric" />
                <span className="text-sm font-medium">Manage Team</span>
              </Button>
            </Link>
            
            <Button
              variant="ghost"
              className="w-full justify-start space-x-3 p-3"
              onClick={() => {/* TODO: Open boss battle prep */}}
            >
              <Sword className="h-4 w-4 text-pokemon-red" />
              <span className="text-sm font-medium">Boss Battle Prep</span>
            </Button>
            
            <Link href="/graveyard">
              <Button variant="ghost" className="w-full justify-start space-x-3 p-3">
                <Cross className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">Graveyard</span>
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </aside>
  );
}
