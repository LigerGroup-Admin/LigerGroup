"use client";

import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { SubmitButton } from "@/components/submit-button";

const ENQUIRY_TYPES = ["Leadership & Capability", "Executive Search", "Other"] as const;

function resolveEnquiryType(raw: string | null): (typeof ENQUIRY_TYPES)[number] | "" {
  if (raw === "leadership-capability") return "Leadership & Capability";
  if (raw === "executive-search") return "Executive Search";
  return "";
}

export function LearnConversationForm() {
  const searchParams = useSearchParams();
  const formState = searchParams.get("form") ?? undefined;
  const preselectedEnquiry = resolveEnquiryType(searchParams.get("enquiry"));

  const fallbackLine = (
    <p className="learn-conversation__fallback">
      Prefer email? <a href="mailto:support@ligerlearn.org">support@ligerlearn.org</a>
    </p>
  );

  if (formState === "submitted") {
    return (
      <div className="learn-conversation__result">
        <div className="form-status form-status--success" role="status">
          <CheckCircle2 size={22} aria-hidden="true" />
          <div>
            <strong>Thanks — that{"'"}s with us.</strong>
            <p>
              Check your inbox and confirm your email — once verified, we
              {"'"}ll respond within one business day.
            </p>
          </div>
        </div>
        {fallbackLine}
      </div>
    );
  }

  return (
    <>
      {formState === "error" ? (
        <div className="form-status form-status--error" role="status">
          <AlertCircle size={22} aria-hidden="true" />
          <div>
            <strong>That did not go through.</strong>
            <p>
              Please check the required fields and try again. If the problem
              continues, contact us by email.
            </p>
          </div>
        </div>
      ) : null}
      <form
        className="lead-form learn-conversation-form"
        action="/api/submissions"
        method="post"
      >
        <input type="hidden" name="site" value="learn" />
        <input type="hidden" name="type" value="learn-conversation" />
        <label className="lead-form__hp" aria-hidden="true">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Work email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Organisation
          <input name="company" autoComplete="organization" required />
        </label>
        <label>
          Enquiry type
          <select name="enquiryType" required defaultValue={preselectedEnquiry}>
            <option value="" disabled>
              Select one
            </option>
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label>
          What is the business problem you want solved?
          <textarea
            name="problem"
            required
            maxLength={600}
            rows={4}
            placeholder="A sentence or two is enough."
          />
          <span className="learn-conversation-form__hint">Up to 600 characters.</span>
        </label>
        <label className="lead-form__consent">
          <input type="checkbox" name="consent" required />
          <span>I agree that LigerLearn may contact me about this conversation.</span>
        </label>
        <SubmitButton className="poster-button">
          Start a conversation
          <ArrowRight size={17} aria-hidden="true" />
        </SubmitButton>
      </form>
      {fallbackLine}
    </>
  );
}
