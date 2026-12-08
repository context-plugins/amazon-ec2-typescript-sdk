import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessSseSpecificationResponseSchema,
  type VerifiedAccessSseSpecificationResponse,
} from "./verified-access-sse-specification-response.js";

export type ModifyVerifiedAccessEndpointPolicyResult = {
  /** The status of the Verified Access policy. */
  policyEnabled?: boolean;
  /** The Verified Access policy document. */
  policyDocument?: string;
  sseSpecification?: VerifiedAccessSseSpecificationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessEndpointPolicyResultSchema: Schema<ModifyVerifiedAccessEndpointPolicyResult> =
  s.object<ModifyVerifiedAccessEndpointPolicyResult>(
    {
      policyEnabled: s.optional(s.boolean()),
      policyDocument: s.optional(s.string()),
      sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationResponseSchema)),
      _keysMap: {
        policyEnabled: "PolicyEnabled",
        policyDocument: "PolicyDocument",
        sseSpecification: "SseSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
