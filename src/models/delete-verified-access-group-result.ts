import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessGroupSchema, type VerifiedAccessGroup } from "./verified-access-group.js";

export type DeleteVerifiedAccessGroupResult = {
  verifiedAccessGroup?: VerifiedAccessGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVerifiedAccessGroupResultSchema: Schema<DeleteVerifiedAccessGroupResult> =
  s.object<DeleteVerifiedAccessGroupResult>(
    {
      verifiedAccessGroup: s.optional(s.lazy(() => verifiedAccessGroupSchema)),
      _keysMap: {
        verifiedAccessGroup: "VerifiedAccessGroup",
      },
    },
    { additionalProperties: s.json() },
  );
