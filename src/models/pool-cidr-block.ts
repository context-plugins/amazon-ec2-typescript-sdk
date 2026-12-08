import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PoolCidrBlock = {
  /** The CIDR block. */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const poolCidrBlockSchema: Schema<PoolCidrBlock> = s.object<PoolCidrBlock>(
  {
    cidr: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
    },
  },
  { additionalProperties: s.json() },
);
