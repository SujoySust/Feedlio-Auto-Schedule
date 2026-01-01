// Step 2: Frequency & Timing
"use client";

import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

interface StepTwoProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function StepTwo({ formData, setFormData }: StepTwoProps) {
  const postsOptions = [1, 2, 3];
  const daysOptions = [
    { value: "weekdays", label: "Weekdays Only" },
    { value: "weekends", label: "Weekends Only" },
    { value: "all", label: "Every Day" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-2">
          Set Frequency & Timing
        </h2>
        <p className="text-slate-600">
          Configure when and how often AI should publish posts
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid gap-2">
          <Label>Posts Per Day</Label>
          <div className="flex gap-3">
            {postsOptions.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setFormData({ ...formData, postsPerDay: num })}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  formData.postsPerDay === num
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                {num} {num === 1 ? "Post" : "Posts"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-2">
          <Label>Publishing Days</Label>
          <div className="grid grid-cols-3 gap-3">
            {daysOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, days: [option.value] })
                }
                className={`py-3 px-4 rounded-lg border-2 transition-all ${
                  formData.days.includes(option.value)
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-2">
          <Label>Time Window</Label>
          <div className="flex items-center gap-4">
            <div className="flex-1 grid gap-2">
              <Label htmlFor="start-time" className="text-xs text-slate-600">
                Start Time
              </Label>
              <input
                id="start-time"
                type="time"
                value={formData.timeWindow.start}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    timeWindow: {
                      ...formData.timeWindow,
                      start: e.target.value,
                    },
                  })
                }
                className="px-3 py-2 rounded-lg border border-slate-200"
              />
            </div>
            <div className="flex-1 grid gap-2">
              <Label htmlFor="end-time" className="text-xs text-slate-600">
                End Time
              </Label>
              <input
                id="end-time"
                type="time"
                value={formData.timeWindow.end}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    timeWindow: { ...formData.timeWindow, end: e.target.value },
                  })
                }
                className="px-3 py-2 rounded-lg border border-slate-200"
              />
            </div>
          </div>
        </div>

        <Card className="rounded-xl border-indigo-100 bg-indigo-50/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-indigo-600" />
                <div>
                  <div className="font-medium text-slate-900">
                    AI chooses best posting time
                  </div>
                  <div className="text-sm text-slate-600">
                    Let AI optimize posting times for engagement
                  </div>
                </div>
              </div>
              <Switch
                checked={formData.aiChooseTime}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, aiChooseTime: checked })
                }
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-2">
          <Label>Schedule Preview</Label>
          <Card className="rounded-xl">
            <CardContent className="p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">
                  Expected posts this week:
                </span>
                <Badge variant="secondary" className="text-base">
                  {formData.postsPerDay *
                    (formData.days.includes("all") ? 7 : 5)}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
