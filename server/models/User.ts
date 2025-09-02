import mongoose, { Schema, Types } from "mongoose";

export const Roles = ["ADMIN","OPS","SELLER","COURIER","CUSTOMER-SUPPORT"] as const;
export type UserRole = typeof Roles[number];

export interface IUser extends mongoose.Document {
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  passwordHash: string;
  addresses: Types.DocumentArray<any>;
  membership?: { tier?: string; startAt?: Date; endAt?: Date };
  wallet?: { balance: number; ledger: any[] };
  kyc?: any;
}

const AddressSchema = new Schema({
  label: String,
  line1: String,
  line2: String,
  city: String,
  state: String,
  pincode: String,
  country: String,
  isDefault: Boolean,
},{ _id: true, timestamps: true });

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  phone: String,
  role: { type: String, enum: Roles, default: "SELLER" },
  passwordHash: { type: String, required: true },
  addresses: [AddressSchema],
  membership: {
    tier: String,
    startAt: Date,
    endAt: Date,
  },
  wallet: {
    balance: { type: Number, default: 0 },
    ledger: { type: [Schema.Types.Mixed], default: [] },
  },
  kyc: Schema.Types.Mixed,
},{ timestamps: true });

export const UserModel = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
