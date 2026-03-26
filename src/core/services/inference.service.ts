import { GoogleGenerativeAI, Part } from "@google/generative-ai";

/**
 * Service to handle transitions and communication with the Gemini Inference Engine.
 */
export class InferenceService {
  private static instance: InferenceService;
  private readonly client: GoogleGenerativeAI;
  private readonly modelId: string = "gemini-flash-latest";

  private constructor() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("Critical: Missing Inference Engine API Key.");
    }
    this.client = new GoogleGenerativeAI(key);
  }

  public static getInstance(): InferenceService {
    if (!InferenceService.instance) {
      InferenceService.instance = new InferenceService();
    }
    return InferenceService.instance;
  }

  /**
   * Processes a structured dialogue and returns the AI's response.
   */
  public async generateresponse(context: { role: string; text: string }[]): Promise<string> {
    try {
      const model = this.client.getGenerativeModel({ model: this.modelId });

      // Build the prompt with instructions and dialogue history
      const instructions = context.find((c) => c.role === "system")?.text || "";
      const dialogue = context
        .filter((c) => c.role !== "system")
        .map((c) => `${c.role === "user" ? "Client" : "Assistant"}: ${c.text}`)
        .join("\n\n");

      const finalPrompt = `
        System Instructions:
        ${instructions}

        Dialogue History:
        ${dialogue}

        Assistant:
      `.trim();

      const result = await model.generateContent(finalPrompt);
      const response = result.response;
      return response.text();
    } catch (err) {
      console.error("Inference Engine failure:", err);
      throw new Error("Unable to process the request through the inference engine.");
    }
  }
}

export const inferenceService = InferenceService.getInstance();
