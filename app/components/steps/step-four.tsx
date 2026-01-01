// Step 4: Platforms, Language & Media
"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { Facebook, Linkedin, Twitter, Instagram } from "lucide-react";

interface StepFourProps {
  formData: any;
  setFormData: (data: any) => void;
}

const PLATFORMS = [
  { value: "facebook", label: "Facebook", icon: Facebook },
  { value: "linkedin", label: "LinkedIn", icon: Linkedin },
  { value: "x", label: "X (Twitter)", icon: Twitter },
  { value: "instagram", label: "Instagram", icon: Instagram },
];

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
];

const MEDIA_OPTIONS = [
  {
    value: "text-only",
    label: "Text Only",
    description: "No images or videos",
  },
  {
    value: "image-every-post",
    label: "Image Every Post",
    description: "AI generates/selects images",
  },
  {
    value: "image-alternate",
    label: "Image Every 2 Posts",
    description: "Mix text and images",
  },
];

export function StepFour({ formData, setFormData }: StepFourProps) {
  const togglePlatform = (platform: string) => {
    const platforms = formData.platforms.includes(platform)
      ? formData.platforms.filter((p: string) => p !== platform)
      : [...formData.platforms, platform];
    setFormData({ ...formData, platforms });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-2">
          Platforms, Language & Media
        </h2>
        <p className="text-slate-600">
          Choose where and how your content will be published
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid gap-2">
          <Label>Select Platforms</Label>
          <div className="grid grid-cols-2 gap-3">
            {PLATFORMS.map((platform) => {
              const Icon = platform.icon;
              return (
                <button
                  key={platform.value}
                  type="button"
                  onClick={() => togglePlatform(platform.value)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.platforms.includes(platform.value)
                      ? "border-indigo-600 bg-indigo-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{platform.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="language">Content Language</Label>
          <Select
            value={formData.language}
            onValueChange={(value) =>
              setFormData({ ...formData, language: value })
            }
          >
            <SelectTrigger id="language">
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label>Media Preferences</Label>
          <div className="grid gap-3">
            {MEDIA_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, mediaPreference: option.value })
                }
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  formData.mediaPreference === option.value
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

        <Card className="rounded-xl border-indigo-100 bg-indigo-50/50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700">
                <span className="font-medium">Platform-optimized content</span>{" "}
                will be generated automatically. AI adapts formatting, hashtags,
                and style for each platform.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
