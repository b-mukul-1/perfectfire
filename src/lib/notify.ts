import type { EnquiryItem } from "./types";

export async function notifyNewEnquiry(enquiry: EnquiryItem): Promise<void> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = process.env.ENQUIRY_NOTIFY_EMAIL?.trim();
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || "Perfect Fire Engineers <onboarding@resend.dev>";

  const tasks: Promise<unknown>[] = [];

  if (webhookUrl) {
    tasks.push(
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "new_enquiry",
          enquiry,
        }),
      }).catch((err) => {
        console.error("[Enquiry Webhook Error]", err);
      })
    );
  }

  if (resendKey && notifyEmail) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyEmail],
          subject: `New Fire Safety Enquiry: ${enquiry.productOrService || "General"} (${enquiry.name})`,
          text: [
            `Reference: ${enquiry.id}`,
            `Name: ${enquiry.name}`,
            `Company: ${enquiry.company || "N/A"}`,
            `Phone: ${enquiry.phone}`,
            `Email: ${enquiry.email}`,
            `Location: ${enquiry.location || "N/A"}`,
            `Product/Service: ${enquiry.productOrService || "General"}`,
            `Quantity: ${enquiry.quantity || "N/A"}`,
            `Source Page: ${enquiry.sourcePage}`,
            "",
            "Message:",
            enquiry.message,
          ].join("\n"),
        }),
      }).catch((err) => {
        console.error("[Enquiry Email Error]", err);
      })
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}
