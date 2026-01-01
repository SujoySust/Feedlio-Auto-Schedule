// Active automation view with live indicators
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  Pause,
  Play,
  Settings,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Preset } from "../page";

interface ActiveViewProps {
  presets: Preset[];
  onBack: () => void;
  onTogglePreset: (id: string) => void;
  onEditPreset: (preset: Preset) => void;
}

export function ActiveView({
  presets,
  onBack,
  onTogglePreset,
  onEditPreset,
}: ActiveViewProps) {
  return (
    <div className="max-w-5xl mx-auto p-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ChevronLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-900 mb-2">
          Active Auto Schedules
        </h1>
        <p className="text-slate-600">
          Monitor and manage your running automation presets
        </p>
      </div>

      {presets.length === 0 ? (
        <Card className="rounded-xl shadow-sm border-slate-200">
          <CardContent className="p-12 text-center">
            <p className="text-slate-600">
              No active presets. Activate a preset from the dashboard.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {presets.map((preset) => (
            <Card
              key={preset.id}
              className="rounded-xl shadow-sm border-green-200 bg-green-50/30"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl">{preset.name}</CardTitle>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        <span className="h-2 w-2 bg-green-600 rounded-full animate-pulse mr-2"></span>
                        Running
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600">
                      {preset.postsPerDay} posts/day ·{" "}
                      {preset.platforms.join(", ")}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onTogglePreset(preset.id)}
                    >
                      <Pause className="h-4 w-4 mr-2" />
                      Pause
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEditPreset(preset)}
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="rounded-lg bg-white border-slate-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <Clock className="h-4 w-4 text-indigo-600" />
                        <span className="text-sm font-medium text-slate-700">
                          Next Post
                        </span>
                      </div>
                      <div className="text-lg font-semibold text-slate-900">
                        {preset.nextPostTime}
                      </div>
                      <div className="text-sm text-slate-600 mt-1">
                        Platform: {preset.platforms[0]}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-lg bg-white border-slate-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-medium text-slate-700">
                          {"Today's Topic"}
                        </span>
                      </div>
                      <div className="text-lg font-semibold text-slate-900">
                        {preset.todayTopic}
                      </div>
                      <div className="text-sm text-slate-600 mt-1">
                        Tone: {preset.tone}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="rounded-lg bg-white border-slate-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-slate-700">
                      AI Activity Log
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="text-slate-900 font-medium">
                          Post generated
                        </span>
                        <span className="text-slate-500 ml-2">2 hours ago</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="text-slate-900 font-medium">
                          Scheduled for LinkedIn
                        </span>
                        <span className="text-slate-500 ml-2">2 hours ago</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="text-slate-900 font-medium">
                          Published to Facebook
                        </span>
                        <span className="text-slate-500 ml-2">5 hours ago</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
