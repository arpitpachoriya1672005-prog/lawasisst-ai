import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authenticationOptions } from "@/core/infrastructure/auth.config";
import { connectToDatabase } from "@/core/infrastructure/db.connection";
import Matter from "@/core/models/Matter";
import Dialogue from "@/core/models/Dialogue";
import { inferenceService } from "@/core/services/inference.service";
import { perspectiveSynthesisSchema } from "@/core/utils/validation.utils";

const SYNTHESIS_DIRECTIVE = `
You are the JusticeMind Synthesis Engine.
Given the following dialogue history, produce a professional 'Preliminary Legal Perspective' document.

Structure the output in high-quality Markdown:
1. Executive Summary
2. Statutory Framework (Relevant Acts/Sections of Indian Law)
3. Procedural Analysis
4. Suggested Strategic Actions
5. Required Documentation
6. Limitations & Disclaimer

Tone: Authoritative, empathetic, and strictly focused on Indian Law.
`.trim();

/**
 * Concludes a legal inquiry by synthesizing a comprehensive legal perspective based on dialogue history.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authenticationOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Access Denied" }, { status: 401 });
    }

    const payload = await req.json();
    const validated = perspectiveSynthesisSchema.safeParse(payload);

    if (!validated.success) {
      return NextResponse.json({ error: "Context Invalidation" }, { status: 400 });
    }

    await connectToDatabase();

    const record = await Matter.findOne({
      _id: payload.id,
      ownerId: session.user.id,
    });

    if (!record) {
      return NextResponse.json({ error: "Matter Reference Not Found" }, { status: 404 });
    }

    // Context for the synthesis engine
    const context = [
      { role: "system", text: SYNTHESIS_DIRECTIVE },
      ...validated.data.logs.map((l) => ({
        role: l.sender,
        text: l.text,
      })),
    ];

    const synthesisResult = await inferenceService.generateresponse(context);

    // Update the record with the final resolution and transition stage
    record.resolution = synthesisResult;
    record.stage = "finalized";
    await record.save();

    // Persist finalized dialogue entry
    await Dialogue.create({
      matterId: record._id,
      sender: "assistant",
      text: "Synthesis Complete. Your finalized preliminary legal perspective is now available for review and export.",
    });

    return NextResponse.json({
      success: true,
      resolution: synthesisResult,
    });
  } catch (err) {
    console.error("Synthesis Engine execution error:", err);
    return NextResponse.json({ error: "Synthesis Failure" }, { status: 500 });
  }
}
