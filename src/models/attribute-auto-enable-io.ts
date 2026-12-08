import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute of the volume. This parameter is required. */
export const AttributeAutoEnableIo = {
  AutoEnableIo: "autoEnableIO",
  ProductCodes: "productCodes",
} as const;
export type AttributeAutoEnableIo =
  | (typeof AttributeAutoEnableIo)[keyof typeof AttributeAutoEnableIo]
  | (string & {});

export const attributeAutoEnableIoSchema: EnumSchema<AttributeAutoEnableIo> =
  s.enumOf<AttributeAutoEnableIo>(AttributeAutoEnableIo);
