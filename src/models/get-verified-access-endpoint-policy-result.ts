import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVerifiedAccessEndpointPolicyResult = {
  /** The status of the Verified Access policy. */
  policyEnabled?: boolean;
  /** The Verified Access policy document. */
  policyDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVerifiedAccessEndpointPolicyResultSchema: Schema<GetVerifiedAccessEndpointPolicyResult> =
  s.object<GetVerifiedAccessEndpointPolicyResult>(
    {
      policyEnabled: s.optional(s.boolean()),
      policyDocument: s.optional(s.string()),
      _keysMap: {
        policyEnabled: "PolicyEnabled",
        policyDocument: "PolicyDocument",
      },
    },
    { additionalProperties: s.json() },
  );
