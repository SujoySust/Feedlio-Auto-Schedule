// Multi-step wizard for creating auto schedule presets
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { StepOne } from "./steps/step-one";
import { StepTwo } from "./steps/step-two";
import { StepThree } from "./steps/step-three";
import { StepFour } from "./steps/step-four";
import { ReviewStep } from "./steps/review-step";
import { Preset } from "../page";

interface CreateWizardProps {
  onComplete: (preset: Preset) => void;
  onCancel: () => void;
  editingPreset: Preset | null;
}

export function CreateWizard({
  onComplete,
  onCancel,
  editingPreset,
}: CreateWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    category: editingPreset?.category || "",
    topics: editingPreset?.topics || [],
    postsPerDay: editingPreset?.postsPerDay || 1,
    days: editingPreset?.days || ["weekdays"],
    timeWindow: editingPreset?.timeWindow || { start: "09:00", end: "17:00" },
    aiChooseTime: true,
    contentSource: editingPreset?.contentSource || "fresh",
    tone: editingPreset?.tone || "professional",
    contentLength: "medium",
    useEmojis: true,
    ctaStyle: "soft",
    platforms: editingPreset?.platforms || [],
    language: editingPreset?.language || "en",
    mediaPreference: editingPreset?.mediaPreference || "image-every-post",
  });

  const totalSteps = 5;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    const preset: Preset = {
      id: editingPreset?.id || `preset-${Date.now()}`,
      name: `${formData.category} Auto Schedule`,
      category: formData.category,
      topics: formData.topics,
      postsPerDay: formData.postsPerDay,
      days: formData.days,
      timeWindow: formData.timeWindow,
      contentSource: formData.contentSource,
      tone: formData.tone,
      platforms: formData.platforms,
      language: formData.language,
      mediaPreference: formData.mediaPreference,
      isActive: editingPreset?.isActive || false,
      nextPostTime: "Today at 2:00 PM",
      todayTopic: formData.topics[0] || "General",
    };
    onComplete(preset);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.category && formData.topics.length > 0;
      case 2:
        return true;
      case 3:
        return true;
      case 4:
        return formData.platforms.length > 0;
      case 5:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8">
      <div className="max-w-5xl mx-auto px-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onCancel} className="mb-4">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-semibold text-slate-900">
            {editingPreset ? "Edit" : "Create"} Auto Schedule
          </h1>
        </div>

        {/* Stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {[1, 2, 3, 4, 5].map((step, idx) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      step === currentStep
                        ? "bg-indigo-600 text-white"
                        : step < currentStep
                        ? "bg-indigo-100 text-indigo-600"
                        : "bg-slate-200 text-slate-400"
                    }`}
                  >
                    {step}
                  </div>
                  <div className="text-xs text-slate-600 mt-2 text-center">
                    {step === 1 && "Topics"}
                    {step === 2 && "Timing"}
                    {step === 3 && "Content"}
                    {step === 4 && "Platforms"}
                    {step === 5 && "Review"}
                  </div>
                </div>
                {idx < 4 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors ${
                      step < currentStep ? "bg-indigo-600" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card className="rounded-xl shadow-sm border-slate-200 mb-6">
          <CardContent className="p-8">
            {currentStep === 1 && (
              <StepOne formData={formData} setFormData={setFormData} />
            )}
            {currentStep === 2 && (
              <StepTwo formData={formData} setFormData={setFormData} />
            )}
            {currentStep === 3 && (
              <StepThree formData={formData} setFormData={setFormData} />
            )}
            {currentStep === 4 && (
              <StepFour formData={formData} setFormData={setFormData} />
            )}
            {currentStep === 5 && <ReviewStep formData={formData} />}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          {currentStep < totalSteps ? (
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              Next
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={!canProceed()}
              className="bg-green-600 hover:bg-green-700"
            >
              Activate Auto Schedule
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
