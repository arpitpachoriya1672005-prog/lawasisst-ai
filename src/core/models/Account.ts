import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * User account details for authentication and ownership.
 */
export interface IAccount extends Document {
  fullName: string;
  emailAddress: string;
  photoUrl?: string;
  authProvider: string;
  externalId: string;
  registrationDate: Date;
  lastUpdated: Date;
}

const AccountSchema = new Schema<IAccount>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    emailAddress: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    photoUrl: String,
    authProvider: {
      type: String,
      required: true,
    },
    externalId: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: {
      createdAt: "registrationDate",
      updatedAt: "lastUpdated",
    },
  }
);

const User: Model<IAccount> =
  mongoose.models.User || mongoose.model<IAccount>("User", AccountSchema);

export default User;
