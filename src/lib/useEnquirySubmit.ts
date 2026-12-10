"use client";

import { useState } from "react";

export type EnquiryFormType = "contact" | "nursery" | "wholesale" | "advice";

/** Posts a form's fields (and optional `attachment` file) to /api/enquiry. */
export function useEnquirySubmit(formType: EnquiryFormType) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const data = new FormData(e.currentTarget);
    data.set("formType", formType);

    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/enquiry.php", { method: "POST", body: data });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !body?.ok) {
        setError(body?.error ?? "Something went wrong. Please try again or WhatsApp us.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setSubmitted(false);
    setError(null);
  };

  return { submitted, sending, error, handleSubmit, reset };
}
