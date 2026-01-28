/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FormDataType } from "@/app/lib/schema";
import { clearDraft, loadDraft } from "@/app/lib/storage";
import { submitForm } from "../actions";

const ReviewPage = () => {
  const router = useRouter();
  const [data, setData] = useState<FormDataType | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const draft = loadDraft<FormDataType>();
    if (!draft) {
      router.push("/form/step-1");
      return;
    }

    setData(draft as FormDataType);
  }, [router]);

  const handleSubmit = async () => {
    if (!data) return;

    setSubmitting(true);
    setError(null);

    const result = await submitForm(data);

    if (!result.success) {
      setError("Submission failed. Please review your data.");
      setSubmitting(false);
      return;
    }

    clearDraft();
    router.push("/");
  };

  if (!data) return null;

  return (
    <>
      <div className="max-w-xl border rounded-md mt-12 mx-auto p-6">
        <h1 className="text-xl font-semibold text-center underline mb-4">
          Review & Submit
        </h1>

        <div className="space-y-3 mb-6 text-sm">
          <div>
            <strong>Name:</strong> {data.fullName}
          </div>
          <div>
            <strong>Email:</strong> {data.email}
          </div>
          <div>
            <strong>Request Type:</strong> {data.requestType}
          </div>
          <div>
            <strong>Subject:</strong> {data.subject}
          </div>
          <div>
            <strong>Description:</strong> {data.description}
          </div>
          <div>
            <strong>Priority:</strong> {data.priority}
          </div>
        </div>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <div className="flex justify-between">
          <button
            onClick={() => router.push("/form/step-2")}
            className="border px-4 py-2 rounded hover:bg-slate-200 cursor-pointer"
            disabled={submitting}
          >
            Back
          </button>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="bg-green-600 hover:bg-green-800 cursor-pointer text-white px-4 py-2 rounded"
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
    </>
  );
};

export default ReviewPage;
