// Main entry point for Feedlio Auto Schedule
"use client";

import { useState } from "react";
import { Dashboard } from "./components/dashboard";
import { ActiveView } from "./components/active-view";
import { AnalyticsView } from "./components/analytics-view";
import { CreateWizard } from "./components/create-wizard";

type View = "dashboard" | "create" | "active" | "analytics";

export interface Preset {
  id: string;
  name: string;
  category: string;
  topics: string[];
  postsPerDay: number;
  days: string[];
  timeWindow: { start: string; end: string };
  contentSource: string;
  tone: string;
  platforms: string[];
  language: string;
  mediaPreference: string;
  isActive: boolean;
  nextPostTime?: string;
  todayTopic?: string;
}

function App() {
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [presets, setPresets] = useState<Preset[]>([]);
  const [editingPreset, setEditingPreset] = useState<Preset | null>(null);

  const handleCreatePreset = (preset: Preset) => {
    if (editingPreset) {
      setPresets(presets.map((p) => (p.id === preset.id ? preset : p)));
      setEditingPreset(null);
    } else {
      setPresets([...presets, preset]);
    }
    setCurrentView("dashboard");
  };

  const handleEditPreset = (preset: Preset) => {
    setEditingPreset(preset);
    setCurrentView("create");
  };

  const handleTogglePreset = (id: string) => {
    setPresets(
      presets.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p))
    );
  };

  const handleDeletePreset = (id: string) => {
    setPresets(presets.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {currentView === "dashboard" && (
        <Dashboard
          presets={presets}
          onCreateNew={() => setCurrentView("create")}
          onViewActive={() => setCurrentView("active")}
          onViewAnalytics={() => setCurrentView("analytics")}
          onEditPreset={handleEditPreset}
          onTogglePreset={handleTogglePreset}
          onDeletePreset={handleDeletePreset}
        />
      )}
      {currentView === "create" && (
        <CreateWizard
          onComplete={handleCreatePreset}
          onCancel={() => {
            setCurrentView("dashboard");
            setEditingPreset(null);
          }}
          editingPreset={editingPreset}
        />
      )}
      {currentView === "active" && (
        <ActiveView
          presets={presets.filter((p) => p.isActive)}
          onBack={() => setCurrentView("dashboard")}
          onTogglePreset={handleTogglePreset}
          onEditPreset={handleEditPreset}
        />
      )}
      {currentView === "analytics" && (
        <AnalyticsView
          presets={presets}
          onBack={() => setCurrentView("dashboard")}
        />
      )}
    </div>
  );
}

export default App;
