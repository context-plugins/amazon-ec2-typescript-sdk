import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessInstanceSchema, type VerifiedAccessInstance } from "./verified-access-instance.js";

export type CreateVerifiedAccessInstanceResult = {
  verifiedAccessInstance?: VerifiedAccessInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVerifiedAccessInstanceResultSchema: Schema<CreateVerifiedAccessInstanceResult> =
  s.object<CreateVerifiedAccessInstanceResult>(
    {
      verifiedAccessInstance: s.optional(s.lazy(() => verifiedAccessInstanceSchema)),
      _keysMap: {
        verifiedAccessInstance: "VerifiedAccessInstance",
      },
    },
    { additionalProperties: s.json() },
  );
