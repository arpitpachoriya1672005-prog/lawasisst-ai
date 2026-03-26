import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authenticationOptions } from "@/core/infrastructure/auth.config";
import { connectToDatabase } from "@/core/infrastructure/db.connection";
import Matter from "@/core/models/Matter";
import Dialogue from "@/core/models/Dialogue";
import { dialogueEntrySchema } from "@/core/utils/validation.utils";

/**
 * Appends a new dialogue entry to an active legal matter.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authenticationOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Access Denied" }, { status: 401 });
    }

    const { id: matterId } = await params;
    const body = await req.json();
    const validated = dialogueEntrySchema.safeParse({ body: body.text });

    if (!validated.success) {
      return NextResponse.json({ error: validated.error.errors[0].message }, { status: 400 });
    }

    await connectToDatabase();

    const record = await Matter.findOne({
      _id: matterId,
      ownerId: session.user.id,
    });

    if (!record) {
      return NextResponse.json({ error: "Inquiry Reference Not Found" }, { status: 404 });
    }

    if (record.stage === "finalized") {
      return NextResponse.json({ error: "Inquiry state is finalized; edits locked." }, { status: 400 });
    }

    const entry = await Dialogue.create({
      matterId: record._id,
      sender: "user",
      text: validated.data.body,
    });

    return NextResponse.json({
      success: true,
      entry: {
        id: entry._id.toString(),
        sender: entry.sender,
        text: entry.text,
        timestamp: entry.createdAt,
      },
    });
  } catch (err) {
    console.error("Dialogue entry creation error:", err);
    return NextResponse.json({ error: "Transaction Failure" }, { status: 500 });
  }
}
