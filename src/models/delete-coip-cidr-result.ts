import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coipCidrSchema, type CoipCidr } from "./coip-cidr.js";

export type DeleteCoipCidrResult = {
  coipCidr?: CoipCidr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCoipCidrResultSchema: Schema<DeleteCoipCidrResult> = s.object<DeleteCoipCidrResult>(
  {
    coipCidr: s.optional(s.lazy(() => coipCidrSchema)),
    _keysMap: {
      coipCidr: "CoipCidr",
    },
  },
  { additionalProperties: s.json() },
);
