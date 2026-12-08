import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the attribute. */
export const AttributeVariantNefrlf = {
  Description: "description",
  Name: "name",
  LoadPermission: "loadPermission",
  ProductCodes: "productCodes",
} as const;
export type AttributeVariantNefrlf =
  | (typeof AttributeVariantNefrlf)[keyof typeof AttributeVariantNefrlf]
  | (string & {});

export const attributeVariantNefrlfSchema: EnumSchema<AttributeVariantNefrlf> =
  s.enumOf<AttributeVariantNefrlf>(AttributeVariantNefrlf);
