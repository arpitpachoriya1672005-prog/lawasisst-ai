import mongoose, { Schema, Document, Model, Types } from "mongoose";

/**
 * Tracks individual exchanges between the user and the assistant.
 */
export interface IDialogue extends Document {
  matterId: Types.ObjectId;
  sender: "user" | "assistant";
  text: string;
  createdAt: Date;
}

const DialogueSchema = new Schema<IDialogue>(
  {
    matterId: {
      type: Schema.Types.ObjectId,
      ref: "Matter",
      required: [true, "Matter ID is essential"],
    },
    sender: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

DialogueSchema.index({ matterId: 1, createdAt: 1 });

const Dialogue: Model<IDialogue> =
  mongoose.models.Dialogue || mongoose.model<IDialogue>("Dialogue", DialogueSchema);

export default Dialogue;
