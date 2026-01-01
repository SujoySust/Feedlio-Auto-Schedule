// Review & Activate Step
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle2,
  Calendar,
  Globe,
  Image,
  MessageSquare,
  Target,
  TrendingUp,
} from "lucide-react";

interface ReviewStepProps {
  formData: any;
}

export function ReviewStep({ formData }: ReviewStepProps) {
  const estimatedPosts =
    formData.postsPerDay * (formData.days.includes("all") ? 7 : 5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-2">
          Review & Activate
        </h2>
        <p className="text-slate-600">
          Review your auto schedule configuration before activation
        </p>
      </div>

      <Card className="rounded-xl border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Configuration Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <Target className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-medium text-slate-900">
                Category & Topics
              </div>
              <div className="text-sm text-slate-600 mt-1">
                {formData.category}
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.topics.map((topic: string) => (
                  <Badge key={topic} variant="secondary">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-medium text-slate-900">Schedule</div>
              <div className="text-sm text-slate-600 mt-1">
                {formData.postsPerDay}{" "}
                {formData.postsPerDay === 1 ? "post" : "posts"} per day ·{" "}
                {formData.days.includes("all")
                  ? "Every day"
                  : formData.days.includes("weekdays")
                  ? "Weekdays"
                  : "Weekends"}{" "}
                · {formData.timeWindow.start} - {formData.timeWindow.end}
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <MessageSquare className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-medium text-slate-900">Content Style</div>
              <div className="text-sm text-slate-600 mt-1">
                {formData.tone} tone · {formData.contentLength} length ·{" "}
                {formData.contentSource} content
                {formData.useEmojis && " · With emojis"}
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <Globe className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-medium text-slate-900">Platforms</div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.platforms.map((platform: string) => (
                  <Badge key={platform} variant="secondary">
                    {platform}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-3">
            <Image className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-medium text-slate-900">Media & Language</div>
              <div className="text-sm text-slate-600 mt-1">
                {formData.mediaPreference.replace("-", " ")} ·{" "}
                {formData.language.toUpperCase()}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Weekly Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day, idx) => {
                const isActive =
                  formData.days.includes("all") ||
                  (formData.days.includes("weekdays") && idx < 5) ||
                  (formData.days.includes("weekends") && idx >= 5);
                return (
                  <div
                    key={day}
                    className={`p-3 rounded-lg text-center ${
                      isActive
                        ? "bg-indigo-100 border border-indigo-200"
                        : "bg-slate-100"
                    }`}
                  >
                    <div className="text-xs text-slate-600 mb-1">{day}</div>
                    <div
                      className={`text-lg font-semibold ${
                        isActive ? "text-indigo-700" : "text-slate-400"
                      }`}
                    >
                      {isActive ? formData.postsPerDay : "-"}
                    </div>
                  </div>
                );
              }
            )}
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-slate-600">Estimated posts per week:</span>
            <Badge variant="secondary" className="text-base">
              {estimatedPosts}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl border-green-100 bg-green-50/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-slate-700">
              Once activated, Feedlio AI will automatically generate, schedule,
              and publish posts according to your configuration. You can pause
              or edit anytime.
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl border-indigo-100 bg-indigo-50/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <TrendingUp className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-slate-700">
              <span className="font-medium">Estimated engagement boost:</span>{" "}
              40-60% based on consistent posting and AI optimization
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
