"use client";

import { Suspense, useActionState } from "react";
import { createSubmission, type FormState } from "@/app/actions";
import type { Dict, Locale } from "@/lib/i18n";
import { PhoneField } from "@/components/PhoneField";
import { SubjectInput } from "@/components/SubjectInput";
import { btnPrimary, fieldInput, fieldLabel, formCard, formGrid, formMsgErr, formMsgOk, honeypot } from "@/lib/ui";

const initial: FormState = { status: "idle", message: "" };

type Props = { locale: Locale; labels: Dict["contact"]; trialSubject: string; whatsappHref?: string | null };

export function ContactForm({ locale, labels, trialSubject, whatsappHref }: Props) {
  const ui = { contact: labels };

  // A free-test request is also sent to WhatsApp so it gets answered quickly.
  async function submit(prev: FormState, form: FormData): Promise<FormState> {
    const result = await createSubmission(prev, form);
    const subject = String(form.get("title") ?? "").trim();
    if (result.status === "success" && whatsappHref && subject === trialSubject) {
      const text = [
        subject,
        `${labels.fullname}: ${String(form.get("fullname") ?? "").trim()}`,
        `${labels.email}: ${String(form.get("email") ?? "").trim()}`,
        String(form.get("description") ?? "").trim(),
      ]
        .filter(Boolean)
        .join("\n");
      // External wa.me URL, not a Next.js route.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = `${whatsappHref}?text=${encodeURIComponent(text)}`;
    }
    return result;
  }
  const [state, action, pending] = useActionState(submit, initial);

  if (state.status === "success") {
    return (
      <div className={formCard}>
        <p className={formMsgOk} role="status">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <div className={formCard}>
      <h2 className="sr-only">{ui.contact.title}</h2>
      <form action={action} className={formGrid}>
        <input type="hidden" name="locale" value={locale} />
        <div className={honeypot} aria-hidden>
          <label>
            Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-fullname">{ui.contact.fullname} *</label>
          <input className={fieldInput} id="c-fullname" name="fullname" required autoComplete="name" maxLength={200} />
        </div>
        <PhoneField id="c-phone" label={ui.contact.phone} codeLabel={ui.contact.phoneCode} />
        <div>
          <label className={fieldLabel} htmlFor="c-email">{ui.contact.email} *</label>
          <input className={fieldInput} id="c-email" name="email" type="email" required autoComplete="email" maxLength={200} />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-title">{ui.contact.subject} *</label>
          {/* useSearchParams needs a Suspense boundary so the rest of the page stays prerendered. */}
          <Suspense fallback={<input className={fieldInput} id="c-title" name="title" required maxLength={200} />}>
            <SubjectInput className={fieldInput} id="c-title" name="title" required maxLength={200} trialSubject={trialSubject} />
          </Suspense>
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-description">{ui.contact.message}</label>
          <textarea className={`${fieldInput} min-h-35 resize-y`} id="c-description" name="description" maxLength={5000} />
        </div>

        {state.status === "error" && (
          <p className={formMsgErr} role="alert">
            {state.message}
          </p>
        )}

        <button type="submit" className={btnPrimary} disabled={pending}>
          {pending ? ui.contact.sending : ui.contact.submit}
        </button>
      </form>
    </div>
  );
}
