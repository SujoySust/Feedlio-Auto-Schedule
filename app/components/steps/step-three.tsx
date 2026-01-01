// Step 3: Content Rules
"use client";

import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Sparkles } from "lucide-react";

interface StepThreeProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function StepThree({ formData, setFormData }: StepThreeProps) {
  const contentSourceOptions = [
    {
      value: "fresh",
      label: "Fresh Content Only",
      description: "AI creates new content every time",
    },
    {
      value: "reuse",
      label: "Reuse Previous Posts",
      description: "Recycle top-performing content",
    },
    {
      value: "mix",
      label: "Mix Both",
      description: "Balance between new and recycled",
    },
  ];

  const toneOptions = [
    { value: "professional", label: "Professional" },
    { value: "casual", label: "Casual" },
    { value: "educational", label: "Educational" },
  ];

  const lengthOptions = [
    { value: "short", label: "Short", description: "50-100 words" },
    { value: "medium", label: "Medium", description: "100-200 words" },
    { value: "long", label: "Long", description: "200-300 words" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-2">
          Content Rules
        </h2>
        <p className="text-slate-600">
          Define how AI should generate and format your content
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid gap-2">
          <Label>Content Source</Label>
          <div className="grid gap-3">
            {contentSourceOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, contentSource: option.value })
                }
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  formData.contentSource === option.value
                    ? "border-indigo-600 bg-indigo-50"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="font-medium text-slate-900">{option.label}</div>
                <div className="text-sm text-slate-600 mt-1">
                  {option.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-2">
          <Label>Tone of Voice</Label>
          <div className="grid grid-cols-3 gap-3">
            {toneOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData({ ...formData, tone: option.value })}
                className={`py-3 px-4 rounded-lg border-2 transition-all ${
                  formData.tone === option.value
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
          <Label>Content Length</Label>
          <div className="grid gap-3">
            {lengthOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, contentLength: option.value })
                }
                className={`p-3 rounded-lg border-2 text-left transition-all flex items-center justify-between ${
                  formData.contentLength === option.value
                    ? "border-indigo-600 bg-indigo-50"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="font-medium text-slate-900">
                    {option.label}
                  </div>
                  <div className="text-sm text-slate-600">
                    {option.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <Card className="rounded-xl border-slate-200">
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-900">Use Emojis</div>
                <div className="text-sm text-slate-600">
                  Add emojis to make posts engaging
                </div>
              </div>
              <Switch
                checked={formData.useEmojis}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, useEmojis: checked })
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-indigo-100 bg-indigo-50/50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700">
                <span className="font-medium">
                  AI will automatically adjust content
                </span>{" "}
                based on platform requirements and best practices for each
                social network.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
