import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The AFI attribute. */
export const Attribute = {
  Description: "description",
  Name: "name",
  LoadPermission: "loadPermission",
  ProductCodes: "productCodes",
} as const;
export type Attribute = (typeof Attribute)[keyof typeof Attribute] | (string & {});

export const attributeSchema: EnumSchema<Attribute> = s.enumOf<Attribute>(Attribute);
