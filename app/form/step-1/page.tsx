"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { step1Schema } from "@/app/lib/schema";
import { loadDraft, saveDraft } from "@/app/lib/storage";

type Step1Data = {
  fullName: string;
  email: string;
  requestType: string;
};

const Step1Page = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<Step1Data>({
    fullName: "",
    email: "",
    requestType: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const draft = loadDraft<Step1Data>();
    if (!draft) return;

    const setData = () => {
      setFormData({
        fullName: typeof draft.fullName === "string" ? draft.fullName : "",
        email: typeof draft.email === "string" ? draft.email : "",
        requestType:
          typeof draft.requestType === "string" ? draft.requestType : "",
      });
    };

    setData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    const result = step1Schema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    saveDraft(formData);
    router.push("/form/step-2");
  };

  return (
    <>
      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-xl font-semibold mb-4">Step 1: Requester Info</h1>

        {/* Full Name */}
        <div className="mb-4">
          <label className="block mb-1">Full Name</label>
          <input
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-1">Email</label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        {/* Request Type */}
        <div className="mb-6">
          <label className="block mb-1">Request Type</label>
          <select
            name="requestType"
            value={formData.requestType}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="">Select</option>
            <option value="grievance">Grievance</option>
            <option value="support">Support</option>
            <option value="other">Other</option>
          </select>
          {errors.requestType && (
            <p className="text-red-500 text-sm">{errors.requestType}</p>
          )}
        </div>

        <button
          onClick={handleNext}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Step1Page;
