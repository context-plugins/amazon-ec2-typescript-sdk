import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CidrBlock = {
  /** The IPv4 CIDR block. */
  cidrBlock?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cidrBlockSchema: Schema<CidrBlock> = s.object<CidrBlock>(
  {
    cidrBlock: s.optional(s.string()),
    _keysMap: {
      cidrBlock: "CidrBlock",
    },
  },
  { additionalProperties: s.json() },
);
