import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableIpamPolicyResult = {
  /** Returns true if the IPAM policy was successfully disabled. */
  return?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableIpamPolicyResultSchema: Schema<DisableIpamPolicyResult> =
  s.object<DisableIpamPolicyResult>(
    {
      return: s.optional(s.boolean()),
      _keysMap: {
        return: "Return",
      },
    },
    { additionalProperties: s.json() },
  );
