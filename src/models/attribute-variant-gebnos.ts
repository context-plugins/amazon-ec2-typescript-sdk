import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The attribute to reset. Currently, only the attribute for permission to create volumes can be
 * reset.
 */
export const AttributeVariantGebnos = {
  ProductCodes: "productCodes",
  CreateVolumePermission: "createVolumePermission",
} as const;
export type AttributeVariantGebnos =
  | (typeof AttributeVariantGebnos)[keyof typeof AttributeVariantGebnos]
  | (string & {});

export const attributeVariantGebnosSchema: EnumSchema<AttributeVariantGebnos> =
  s.enumOf<AttributeVariantGebnos>(AttributeVariantGebnos);
