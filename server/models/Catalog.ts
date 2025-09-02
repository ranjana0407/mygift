import mongoose, { Schema } from "mongoose";

export interface ICategory extends mongoose.Document {
  name: string;
  slug: string;
  icon?: string;
  parentId?: Schema.Types.ObjectId | null;
  sort?: number;
}

const CategorySchema = new Schema<ICategory>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  icon: String,
  parentId: { type: Schema.Types.ObjectId, ref: "Category" },
  sort: Number,
},{ timestamps: true });

export const CategoryModel = mongoose.models.Category || mongoose.model<ICategory>("Category", CategorySchema);

export interface IVariant {
  sku: string;
  attrs?: { size?: string; weight?: string; color?: string };
  price: number;
  stock: number;
  images?: string[];
}

export interface IProduct extends mongoose.Document {
  title: string;
  slug: string;
  categoryId: Schema.Types.ObjectId;
  tags: string[];
  description?: string;
  media: string[];
  variants: IVariant[];
  basePrice: number;
  inventory?: number;
  personalization?: { enable: boolean; fields: any[] };
  speedBadges?: string[];
  addOns?: Schema.Types.ObjectId[];
  sellerId?: Schema.Types.ObjectId;
  ratings?: { avg: number; count: number };
  active: boolean;
}

const VariantSchema = new Schema<IVariant>({
  sku: { type: String, required: true },
  attrs: {
    size: String,
    weight: String,
    color: String,
  },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  images: [String],
},{ _id: false });

const ProductSchema = new Schema<IProduct>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
  tags: { type: [String], default: [] },
  description: String,
  media: { type: [String], default: [] },
  variants: { type: [VariantSchema], default: [] },
  basePrice: { type: Number, required: true },
  inventory: Number,
  personalization: Schema.Types.Mixed,
  speedBadges: { type: [String], default: [] },
  addOns: [{ type: Schema.Types.ObjectId, ref: "AddOn" }],
  sellerId: { type: Schema.Types.ObjectId, ref: "User" },
  ratings: { avg: { type: Number, default: 0 }, count: { type: Number, default: 0 } },
  active: { type: Boolean, default: true },
},{ timestamps: true });

export const ProductModel = mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
