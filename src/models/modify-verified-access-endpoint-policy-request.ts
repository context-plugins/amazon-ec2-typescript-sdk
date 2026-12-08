import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessSseSpecificationRequestSchema,
  type VerifiedAccessSseSpecificationRequest,
} from "./verified-access-sse-specification-request.js";

export type ModifyVerifiedAccessEndpointPolicyRequest = {
  /** The ID of the Verified Access endpoint. */
  verifiedAccessEndpointId: string;
  /** The status of the Verified Access policy. */
  policyEnabled?: boolean;
  /** The Verified Access policy document. */
  policyDocument?: string;
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  sseSpecification?: VerifiedAccessSseSpecificationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessEndpointPolicyRequestSchema: Schema<ModifyVerifiedAccessEndpointPolicyRequest> =
  s.object<ModifyVerifiedAccessEndpointPolicyRequest>(
    {
      verifiedAccessEndpointId: s.string(),
      policyEnabled: s.optional(s.boolean()),
      policyDocument: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationRequestSchema)),
      _keysMap: {
        verifiedAccessEndpointId: "VerifiedAccessEndpointId",
        policyEnabled: "PolicyEnabled",
        policyDocument: "PolicyDocument",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        sseSpecification: "SseSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
