// Analytics & AI Insights view
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, TrendingUp, Target, Sparkles } from "lucide-react";
import { Preset } from "../page";
import { Badge } from "@/components/ui/badge";

interface AnalyticsViewProps {
  presets: Preset[];
  onBack: () => void;
}

export function AnalyticsView({ presets, onBack }: AnalyticsViewProps) {
  return (
    <div className="max-w-5xl mx-auto p-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ChevronLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-900 mb-2">
          Analytics & AI Insights
        </h1>
        <p className="text-slate-600">
          Track performance and get AI-powered recommendations
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="rounded-xl shadow-sm border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-slate-700">
              Engagement Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-slate-900">+42%</div>
            <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />
              vs last month
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl shadow-sm border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-slate-700">
              Best Topic
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold text-slate-900">
              AI & Machine Learning
            </div>
            <p className="text-sm text-slate-500 mt-1">234 avg. engagements</p>
          </CardContent>
        </Card>

        <Card className="rounded-xl shadow-sm border-slate-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-slate-700">
              Best Platform
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold text-slate-900">LinkedIn</div>
            <p className="text-sm text-slate-500 mt-1">
              3.2x higher engagement
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-xl shadow-sm border-slate-200 mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              AI Recommendations
            </CardTitle>
            <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-100">
              3 New
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Card className="rounded-lg border-indigo-100 bg-indigo-50/50">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-900 mb-1">
                    Increase LinkedIn posts
                  </div>
                  <p className="text-sm text-slate-600">
                    Your LinkedIn posts get 3x more engagement. Consider
                    increasing frequency to 2 posts/day.
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  Apply
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-lg border-indigo-100 bg-indigo-50/50">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-900 mb-1">
                    Educational tone performs better
                  </div>
                  <p className="text-sm text-slate-600">
                    Posts with educational tone have 28% higher engagement rate
                    across all platforms.
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  Apply
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-lg border-indigo-100 bg-indigo-50/50">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-900 mb-1">
                    Optimal posting time: 2-4 PM
                  </div>
                  <p className="text-sm text-slate-600">
                    Your audience is most active between 2-4 PM. Shift your time
                    window for better reach.
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  Apply
                </Button>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Performance by Platform</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {["LinkedIn", "Facebook", "X", "Instagram"].map((platform, idx) => {
            const engagement = [234, 156, 98, 187][idx];
            const percentage = [95, 65, 42, 78][idx];
            return (
              <div key={platform} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <span className="font-medium text-slate-900 w-24">
                    {platform}
                  </span>
                  <div className="flex-1 bg-slate-100 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-sm text-slate-600 ml-4">
                  {engagement} avg. engagements
                </span>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
