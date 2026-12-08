import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute. */
export const AttributeWithoutDescription = {
  LoadPermission: "loadPermission",
} as const;
export type AttributeWithoutDescription =
  | (typeof AttributeWithoutDescription)[keyof typeof AttributeWithoutDescription]
  | (string & {});

export const attributeWithoutDescriptionSchema: EnumSchema<AttributeWithoutDescription> =
  s.enumOf<AttributeWithoutDescription>(AttributeWithoutDescription);
