import mongoose, { Schema, Document, Model, Types } from "mongoose";

/**
 * Represents a legal inquiry or case filed by a user.
 */
export interface IMatter extends Document {
  subject: string;
  ownerId: Types.ObjectId;
  stage: "active" | "finalized";
  resolution?: string;
  createdAt: Date;
  updatedAt: Date;
}

const MatterSchema = new Schema<IMatter>(
  {
    subject: {
      type: String,
      required: [true, "Subject is required"],
      maxlength: [200, "Subject is too long"],
      trim: true,
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    stage: {
      type: String,
      enum: ["active", "finalized"],
      default: "active",
    },
    resolution: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

MatterSchema.index({ ownerId: 1, createdAt: -1 });

const Matter: Model<IMatter> =
  mongoose.models.Matter || mongoose.model<IMatter>("Matter", MatterSchema);

export default Matter;
