// Auto Schedule Dashboard - Main view
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Calendar,
  TrendingUp,
  Settings,
  Play,
  Pause,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Preset } from "../page";

interface DashboardProps {
  presets: Preset[];
  onCreateNew: () => void;
  onViewActive: () => void;
  onViewAnalytics: () => void;
  onEditPreset: (preset: Preset) => void;
  onTogglePreset: (id: string) => void;
  onDeletePreset: (id: string) => void;
}

export function Dashboard({
  presets,
  onCreateNew,
  onViewAnalytics,
  onEditPreset,
  onTogglePreset,
  onDeletePreset,
}: DashboardProps) {
  const activePresets = presets.filter((p) => p.isActive);
  const todaysPosts = activePresets.reduce((sum, p) => sum + p.postsPerDay, 0);

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-semibold text-slate-900">
            Auto Schedule
          </h1>
          <Button
            onClick={onCreateNew}
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Auto Schedule
          </Button>
        </div>
        <p className="text-slate-600 text-lg">
          Let Feedlio AI publish daily content automatically
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="rounded-xl shadow-sm border-slate-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium text-slate-700">
                Active Presets
              </CardTitle>
              <Play className="h-5 w-5 text-indigo-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-slate-900">
              {activePresets.length}
            </div>
            <p className="text-sm text-slate-500 mt-1">
              {activePresets.length > 0 && (
                <span className="text-green-600 flex items-center gap-1 mt-1">
                  <span className="h-2 w-2 bg-green-600 rounded-full animate-pulse"></span>
                  AI Running
                </span>
              )}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl shadow-sm border-slate-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium text-slate-700">
                {"Today's Posts"}
              </CardTitle>
              <Calendar className="h-5 w-5 text-indigo-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-slate-900">
              {todaysPosts}
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Scheduled automatically
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl shadow-sm border-slate-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium text-slate-700">
                AI Insights
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-indigo-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-slate-700 font-medium">
              Performance tracking
            </div>
            <Button
              variant="link"
              className="p-0 h-auto text-indigo-600 text-sm mt-1"
              onClick={onViewAnalytics}
            >
              View Analytics →
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Active Presets List */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">
          Your Presets
        </h2>
        {presets.length === 0 ? (
          <Card className="rounded-xl shadow-sm border-slate-200">
            <CardContent className="p-12 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  No presets yet
                </h3>
                <p className="text-slate-600 mb-6">
                  Create your first auto schedule preset to let AI handle your
                  social media content automatically.
                </p>
                <Button
                  onClick={onCreateNew}
                  size="lg"
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Preset
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {presets.map((preset) => (
              <Card
                key={preset.id}
                className="rounded-xl shadow-sm border-slate-200"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-slate-900">
                          {preset.name}
                        </h3>
                        <Badge
                          variant={preset.isActive ? "default" : "secondary"}
                          className={
                            preset.isActive
                              ? "bg-green-100 text-green-700 hover:bg-green-100"
                              : ""
                          }
                        >
                          {preset.isActive ? "Active" : "Paused"}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-3">
                        <span className="flex items-center gap-1">
                          <span className="font-medium">
                            {preset.postsPerDay}
                          </span>{" "}
                          posts/day
                        </span>
                        <span>•</span>
                        <span>{preset.platforms.join(", ")}</span>
                        <span>•</span>
                        <span>{preset.topics.length} topics</span>
                      </div>
                      {preset.isActive && preset.nextPostTime && (
                        <div className="text-sm text-slate-500">
                          Next post:{" "}
                          <span className="font-medium text-slate-700">
                            {preset.nextPostTime}
                          </span>
                          {preset.todayTopic && (
                            <span className="ml-2">
                              · Topic:{" "}
                              <span className="font-medium text-slate-700">
                                {preset.todayTopic}
                              </span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      <Switch
                        checked={preset.isActive}
                        onCheckedChange={() => onTogglePreset(preset.id)}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEditPreset(preset)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeletePreset(preset.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
