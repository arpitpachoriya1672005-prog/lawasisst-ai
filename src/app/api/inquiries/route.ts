import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authenticationOptions } from "@/core/infrastructure/auth.config";
import { connectToDatabase } from "@/core/infrastructure/db.connection";
import Matter from "@/core/models/Matter";
import Account from "@/core/models/Account";
import Dialogue from "@/core/models/Dialogue";
import { inquiryMetadataSchema } from "@/core/utils/validation.utils";

/**
 * Handles retrieval of all legal inquiries for the authenticated session.
 */
export async function GET() {
  try {
    const session = await getServerSession(authenticationOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Access Denied" }, { status: 401 });
    }

    await connectToDatabase();

    const matters = await Matter.find({ ownerId: session.user.id })
      .sort({ createdAt: -1 })
      .select("subject stage createdAt lastUpdated")
      .lean();

    return NextResponse.json({
      success: true,
      records: matters.map((m: any) => ({
        id: m._id.toString(),
        subject: m.subject,
        stage: m.stage,
        timestamp: m.createdAt,
      })),
    });
  } catch (err) {
    console.error("Registry retrieval error:", err);
    return NextResponse.json({ error: "System Unavailable" }, { status: 500 });
  }
}

/**
 * Initiates a new inquiry and establishes the initial context.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authenticationOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Access Denied" }, { status: 401 });
    }

    const payload = await req.json();
    const validated = inquiryMetadataSchema.safeParse({
      topic: payload.subject,
      description: payload.overview,
    });

    if (!validated.success) {
      return NextResponse.json({ error: "Input Invalidation: " + validated.error.errors[0].message }, { status: 400 });
    }

    await connectToDatabase();

    // Persist basic matter record
    const entry = await Matter.create({
      subject: validated.data.topic,
      ownerId: session.user.id,
      stage: "active",
    });

    // Seed the dialogue with user's initial overview
    await Dialogue.create({
      matterId: entry._id,
      sender: "user",
      text: validated.data.description,
    });

    return NextResponse.json({
      success: true,
      referenceId: entry._id.toString(),
    });
  } catch (err) {
    console.error("Inquiry initialization error:", err);
    return NextResponse.json({ error: "Transaction Failure" }, { status: 500 });
  }
}
