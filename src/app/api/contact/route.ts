import { z } from "zod";

const inquiry = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(3500),
  phone: z.string().max(50).optional(),
  company: z.string().max(150).optional(),
  budget: z.string().max(50).optional(),
  model: z.string().max(50).optional(),
  interest: z.string().max(120).optional(),
  timeline: z.string().max(50).optional(),
});

export async function POST(request: Request) {
  const parsed = inquiry.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return Response.json({ error: "Check the form fields." }, { status: 400 });
  const origin = process.env.PANKH_INBOX_ORIGIN;
  if (!origin)
    return Response.json({ error: "Inbox unavailable." }, { status: 503 });
  const { name, email, message, company, phone, budget, timeline } =
    parsed.data;
  const details = [
    message,
    parsed.data.interest && "Project: " + parsed.data.interest,
    parsed.data.model && "Engagement: " + parsed.data.model,
    phone && "Phone: " + phone,
    timeline && "Timeline: " + timeline,
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const response = await fetch(new URL("/api/contact", origin), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        message: details,
        company,
        budget,
        service: "Pankh discovery call",
      }),
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok && (await response.json()).id)
      return Response.json({ received: true }, { status: 201 });
  } catch {
    /* Do not log inquiry data. */
  }
  return Response.json(
    { error: "Unable to confirm delivery." },
    { status: 502 },
  );
}
