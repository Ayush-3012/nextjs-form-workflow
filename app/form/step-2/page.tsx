"use client";

import { step2Schema } from "@/app/lib/schema";
import { loadDraft, saveDraft } from "@/app/lib/storage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Step2Data = {
  subject: string;
  description: string;
  priority: "low" | "medium" | "high";
};

const Step2Page = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<Step2Data>({
    subject: "",
    description: "",
    priority: "medium",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const draft = loadDraft<Step2Data>();
    if (!draft) return;

    const setData = () => {
      setFormData({
        subject: typeof draft.subject === "string" ? draft.subject : "",
        description:
          typeof draft.description === "string" ? draft.description : "",
        priority:
          draft.priority === "low" ||
          draft.priority === "medium" ||
          draft.priority === "high"
            ? draft.priority
            : "medium",
      });
    };

    setData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    const result = step2Schema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    saveDraft(formData);
    router.push("/form/review");
  };

  const handlePrev = () => {
    saveDraft(formData);
    router.push("/form/step-1");
  };

  return (
    <>
      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-xl font-semibold mb-4">Step 2: Request Details</h1>

        {/* Subject */}
        <div className="mb-4">
          <label className="block mb-1">Subject</label>
          <input
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.subject && (
            <p className="text-red-500 text-sm">{errors.subject}</p>
          )}
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows={4}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description}</p>
          )}
        </div>

        {/* Priority */}
        <div className="mb-6">
          <label className="block mb-1">Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrev}
            className="border cursor-pointer hover:bg-slate-200 px-4 py-2 rounded"
          >
            Back
          </button>

          <button
            onClick={handleNext}
            className="bg-blue-600 hover:bg-blue-800 text-white px-4 py-2 rounded cursor-pointer"
          >
            Review
          </button>
        </div>
      </div>
    </>
  );
};

export default Step2Page;
