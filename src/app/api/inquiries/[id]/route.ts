import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authenticationOptions } from "@/core/infrastructure/auth.config";
import { connectToDatabase } from "@/core/infrastructure/db.connection";
import Matter from "@/core/models/Matter";
import Dialogue from "@/core/models/Dialogue";

/**
 * Access individual legal matter records and their associated dialogue history.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authenticationOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized Access" }, { status: 401 });
    }

    const { id: matterId } = await params;

    await connectToDatabase();

    const record = await Matter.findOne({
      _id: matterId,
      ownerId: session.user.id,
    }).lean();

    if (!record) {
      return NextResponse.json({ error: "Inquiry Not Found" }, { status: 404 });
    }

    const dialogueHistory = await Dialogue.find({ matterId: record._id })
      .sort({ createdAt: 1 })
      .lean();

    return NextResponse.json({
      success: true,
      matter: {
        id: record._id.toString(),
        subject: record.subject,
        stage: record.stage,
        resolution: record.resolution,
        timestamp: record.createdAt,
      },
      history: dialogueHistory.map((d: any) => ({
        id: d._id.toString(),
        sender: d.sender,
        text: d.text,
        timestamp: d.createdAt,
      })),
    });
  } catch (err) {
    console.error("Single inquiry retrieval failure:", err);
    return NextResponse.json({ error: "Query Processing Error" }, { status: 500 });
  }
}
