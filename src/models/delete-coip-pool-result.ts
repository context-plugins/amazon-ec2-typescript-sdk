import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coipPoolSchema, type CoipPool } from "./coip-pool.js";

export type DeleteCoipPoolResult = {
  coipPool?: CoipPool;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCoipPoolResultSchema: Schema<DeleteCoipPoolResult> = s.object<DeleteCoipPoolResult>(
  {
    coipPool: s.optional(s.lazy(() => coipPoolSchema)),
    _keysMap: {
      coipPool: "CoipPool",
    },
  },
  { additionalProperties: s.json() },
);
