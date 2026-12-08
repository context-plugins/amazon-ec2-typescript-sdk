import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AttributeName = {
  SupportedPlatforms: "supported-platforms",
  DefaultVpc: "default-vpc",
} as const;
export type AttributeName = (typeof AttributeName)[keyof typeof AttributeName] | (string & {});

export const attributeNameSchema: EnumSchema<AttributeName> = s.enumOf<AttributeName>(AttributeName);
