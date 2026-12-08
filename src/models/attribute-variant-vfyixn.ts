import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The snapshot attribute to modify. Only volume creation permissions can be modified. */
export const AttributeVariantVfyixn = {
  ProductCodes: "productCodes",
  CreateVolumePermission: "createVolumePermission",
} as const;
export type AttributeVariantVfyixn =
  | (typeof AttributeVariantVfyixn)[keyof typeof AttributeVariantVfyixn]
  | (string & {});

export const attributeVariantVfyixnSchema: EnumSchema<AttributeVariantVfyixn> =
  s.enumOf<AttributeVariantVfyixn>(AttributeVariantVfyixn);
