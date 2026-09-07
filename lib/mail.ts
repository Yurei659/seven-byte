import type { ContactPayload } from "@/lib/contact";

export type DeliveryResult = {
  delivered: boolean;
  provider: "noop" | "resend" | "sendgrid" | "ses";
};

/**
 * Mail delivery adapter.
 * Currently a no-op that acknowledges a valid payload.
 * Swap the implementation later for Resend / SendGrid / Amazon SES
 * without changing the API route contract.
 */
export async function deliverContactMessage(
  payload: Omit<ContactPayload, "website">,
): Promise<DeliveryResult> {
  // Intentionally do not log personal data (name/email/message).
  void payload;

  // Future example:
  // await resend.emails.send({ ... })
  // await sgMail.send({ ... })
  // await ses.sendEmail({ ... })

  return {
    delivered: true,
    provider: "noop",
  };
}
