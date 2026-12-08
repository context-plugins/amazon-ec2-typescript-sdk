import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessGroupSchema, type VerifiedAccessGroup } from "./verified-access-group.js";

export type ModifyVerifiedAccessGroupResult = {
  verifiedAccessGroup?: VerifiedAccessGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessGroupResultSchema: Schema<ModifyVerifiedAccessGroupResult> =
  s.object<ModifyVerifiedAccessGroupResult>(
    {
      verifiedAccessGroup: s.optional(s.lazy(() => verifiedAccessGroupSchema)),
      _keysMap: {
        verifiedAccessGroup: "VerifiedAccessGroup",
      },
    },
    { additionalProperties: s.json() },
  );
