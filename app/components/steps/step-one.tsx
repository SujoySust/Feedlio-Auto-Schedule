// Step 1: Category & Topics
"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { X, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface StepOneProps {
  formData: any;
  setFormData: (data: any) => void;
}

const CATEGORIES = [
  { value: "marketing", label: "Marketing" },
  { value: "tech", label: "Technology" },
  { value: "crypto", label: "Crypto & Web3" },
  { value: "business", label: "Business" },
  { value: "custom", label: "Custom" },
];

const TRENDING_TOPICS = [
  "AI & Machine Learning",
  "Content Strategy",
  "Growth Hacking",
  "Product Management",
  "Remote Work",
  "Digital Marketing",
];

export function StepOne({ formData, setFormData }: StepOneProps) {
  const [newTopic, setNewTopic] = useState("");

  const handleAddTopic = (topic: string) => {
    if (topic && !formData.topics.includes(topic)) {
      setFormData({ ...formData, topics: [...formData.topics, topic] });
      setNewTopic("");
    }
  };

  const handleRemoveTopic = (topic: string) => {
    setFormData({
      ...formData,
      topics: formData.topics.filter((t: string) => t !== topic),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-2">
          Choose Category & Topics
        </h2>
        <p className="text-slate-600">
          Select your content category and the topics you want AI to cover
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="category">Content Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) =>
                setFormData({ ...formData, category: value })
              }
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="topics">Topics</Label>
            <div className="flex gap-2">
              <Input
                id="topics"
                placeholder="Add a topic (e.g., SEO, Email Marketing)"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddTopic(newTopic);
                  }
                }}
              />
              <Button type="button" onClick={() => handleAddTopic(newTopic)}>
                Add
              </Button>
            </div>
            {formData.topics.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.topics.map((topic: string) => (
                  <Badge
                    key={topic}
                    variant="secondary"
                    className="px-3 py-1.5 text-sm"
                  >
                    {topic}
                    <button
                      type="button"
                      onClick={() => handleRemoveTopic(topic)}
                      className="ml-2 hover:text-red-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <Card className="rounded-xl border-indigo-100 bg-indigo-50/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                AI Suggestions
              </CardTitle>
              <CardDescription>
                Trending topics in your category
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {TRENDING_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleAddTopic(topic)}
                  className="block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-white transition-colors text-slate-700"
                  disabled={formData.topics.includes(topic)}
                >
                  {topic}
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
