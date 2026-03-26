import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authenticationOptions } from "@/core/infrastructure/auth.config";
import { connectToDatabase } from "@/core/infrastructure/db.connection";
import Matter from "@/core/models/Matter";
import Dialogue from "@/core/models/Dialogue";
import { inferenceService } from "@/core/services/inference.service";
import { followUpContextSchema } from "@/core/utils/validation.utils";

const EXPERT_SYSTEM_PROMPT = `
You are the JusticeMind Intelligence Engine, a specialized AI for Indian Jurisprudence.
Your objective is to collect precise details about a client's legal inquiry.

Guidelines:
- Reference specific Indian legal contexts (e.g., IPC, CrPC, Property Act, Family Law).
- Request exactly ONE piece of missing information at a time.
- Categorize the situation within the Indian legal framework.
- If the context is sufficient for a preliminary assessment, output: [[READY_FOR_SYNTHESIS]].
- Maintain a highly professional and analytical tone.
`.trim();

/**
 * Triggers the AI inference engine to generate the next logical step in the consultation dialogue.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authenticationOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Access Denied" }, { status: 401 });
    }

    const payload = await req.json();
    const validated = followUpContextSchema.safeParse(payload);

    if (!validated.success) {
      return NextResponse.json({ error: "Invalid Contextual Data" }, { status: 400 });
    }

    await connectToDatabase();

    const record = await Matter.findOne({
      _id: payload.matterId,
      ownerId: session.user.id,
    });

    if (!record) {
      return NextResponse.json({ error: "Matter Reference Not Found" }, { status: 404 });
    }

    // Assemble dialogue context for inference
    const context = [
      { role: "system", text: EXPERT_SYSTEM_PROMPT },
      ...validated.data.history.map((h) => ({
        role: h.sender,
        text: h.text,
      })),
    ];

    const inferenceResult = await inferenceService.generateresponse(context);

    // Determine if synthesis is ready
    const isSynthesisPhase = inferenceResult.includes("[[READY_FOR_SYNTHESIS]]");

    const finalResponseText = isSynthesisPhase
      ? "I have successfully analyzed the core components of your inquiry. I am now prepared to synthesize a preliminary legal perspective."
      : inferenceResult;

    // Persist the AI's response
    const entry = await Dialogue.create({
      matterId: record._id,
      sender: "assistant",
      text: finalResponseText,
    });

    return NextResponse.json({
      success: true,
      response: {
        id: entry._id.toString(),
        sender: entry.sender,
        text: entry.text,
        timestamp: entry.createdAt,
      },
      advancementPossible: isSynthesisPhase,
    });
  } catch (err) {
    console.error("Intelligence Engine execution error:", err);
    return NextResponse.json({ error: "Inference Failure" }, { status: 500 });
  }
}
