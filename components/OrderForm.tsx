"use client";

import { useActionState } from "react";
import { createOrder, type FormState } from "@/app/actions";
import type { Dict, Locale } from "@/lib/i18n";
import { formatPrice, type Prices } from "@/lib/currency";
import { PhoneField } from "@/components/PhoneField";
import { useCurrency } from "@/components/useCurrency";
import { btnOutline, btnPrimary, fieldInput, fieldLabel, formCard, formGrid, formMsgErr, formMsgOk, honeypot } from "@/lib/ui";

const initial: FormState = { status: "idle", message: "" };

type Props = {
  planId: string;
  /** wa.me link without text; the message gets the plan price in the visitor's currency. */
  whatsappHref?: string | null;
  whatsappText: string;
  price?: Prices;
  locale: Locale;
  labels: Dict["order"];
};

export function OrderForm({ planId, whatsappHref: waBase, whatsappText, price, locale, labels }: Props) {
  const ui = { order: labels };
  const currency = useCurrency();
  const planLine = `${whatsappText} (${formatPrice(price, currency, locale)})`;
  const whatsappHref = waBase ? `${waBase}?text=${encodeURIComponent(planLine)}` : null;

  // Saves the order, then opens WhatsApp with the plan, price, full name and email already written.
  async function submit(prev: FormState, form: FormData): Promise<FormState> {
    const result = await createOrder(prev, form);
    if (result.status === "success" && waBase) {
      const text = [
        planLine,
        `${labels.fullname}: ${String(form.get("fullname") ?? "").trim()}`,
        `${labels.email}: ${String(form.get("email") ?? "").trim()}`,
      ].join("\n");
      // External wa.me URL, not a Next.js route.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = `${waBase}?text=${encodeURIComponent(text)}`;
    }
    return result;
  }
  const [state, action, pending] = useActionState(submit, initial);

  return (
    <div className={formCard}>
      <h2 className="mb-2 text-[1.4rem] font-extrabold text-fg">{ui.order.title}</h2>
      <p className="mb-6 text-[0.92rem] leading-[1.7] text-muted">{ui.order.sub}</p>

      {state.status === "success" ? (
        <div className={formMsgOk} role="status">
          {state.message}
          {whatsappHref && (
            <>
              {" "}
              <a href={whatsappHref} className="font-bold text-fg" target="_blank" rel="noopener noreferrer">
                {ui.order.whatsapp} →
              </a>
            </>
          )}
        </div>
      ) : (
        <form action={action} className={formGrid}>
          <input type="hidden" name="planId" value={planId} />
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="currency" value={currency} />
          <div className={honeypot} aria-hidden>
            <label>
              Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div>
            <label className={fieldLabel} htmlFor="order-fullname">{ui.order.fullname} *</label>
            <input className={fieldInput} id="order-fullname" name="fullname" required autoComplete="name" maxLength={200} />
          </div>
          <PhoneField id="order-phone" label={ui.order.phone} codeLabel={ui.order.phoneCode} />
          <div>
            <label className={fieldLabel} htmlFor="order-email">{ui.order.email} *</label>
            <input className={fieldInput} id="order-email" name="email" type="email" required autoComplete="email" maxLength={200} />
          </div>

          {state.status === "error" && (
            <p className={formMsgErr} role="alert">
              {state.message}
            </p>
          )}

          <button type="submit" className={btnPrimary} disabled={pending}>
            {pending ? ui.order.sending : ui.order.submit}
          </button>
          {whatsappHref && (
            <a href={whatsappHref} className={btnOutline} target="_blank" rel="noopener noreferrer">
              💬 {ui.order.whatsapp}
            </a>
          )}
        </form>
      )}
    </div>
  );
}
