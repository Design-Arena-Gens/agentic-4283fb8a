import { NextResponse } from "next/server";
import type { ContactMessage } from "@/lib/types";

const receivedMessages: ContactMessage[] = [];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactMessage;
    const validation = validate(body);

    if (!validation.valid) {
      return NextResponse.json({ error: validation.message }, { status: 400 });
    }

    const sanitized: ContactMessage = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      message: body.message.trim()
    };

    receivedMessages.push(sanitized);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to process contact submission", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}

export function GET() {
  return NextResponse.json({ total: receivedMessages.length });
}

function validate(message: ContactMessage): { valid: boolean; message?: string } {
  if (!message) {
    return { valid: false, message: "Missing payload" };
  }

  if (!message.name || message.name.trim().length < 2) {
    return { valid: false, message: "Please share your name" };
  }

  if (!message.email || !/^\S+@\S+\.\S+$/.test(message.email)) {
    return { valid: false, message: "Provide a valid email" };
  }

  if (!message.message || message.message.trim().length < 20) {
    return { valid: false, message: "Tell me a bit more about your project" };
  }

  return { valid: true };
}
