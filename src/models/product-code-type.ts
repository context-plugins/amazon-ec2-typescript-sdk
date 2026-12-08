import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of product code. */
export const ProductCodeType = {
  Devpay: "devpay",
  Marketplace: "marketplace",
} as const;
export type ProductCodeType = (typeof ProductCodeType)[keyof typeof ProductCodeType] | (string & {});

export const productCodeTypeSchema: EnumSchema<ProductCodeType> = s.enumOf<ProductCodeType>(ProductCodeType);
