import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coipPoolSchema, type CoipPool } from "./coip-pool.js";

export type CreateCoipPoolResult = {
  coipPool?: CoipPool;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCoipPoolResultSchema: Schema<CreateCoipPoolResult> = s.object<CreateCoipPoolResult>(
  {
    coipPool: s.optional(s.lazy(() => coipPoolSchema)),
    _keysMap: {
      coipPool: "CoipPool",
    },
  },
  { additionalProperties: s.json() },
);
