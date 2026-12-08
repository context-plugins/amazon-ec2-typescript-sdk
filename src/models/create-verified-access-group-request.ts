import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  verifiedAccessSseSpecificationRequestSchema,
  type VerifiedAccessSseSpecificationRequest,
} from "./verified-access-sse-specification-request.js";

export type CreateVerifiedAccessGroupRequest = {
  /** The ID of the Verified Access instance. */
  verifiedAccessInstanceId: string;
  /** A description for the Verified Access group. */
  description?: string;
  /** The Verified Access policy document. */
  policyDocument?: string;
  /** The tags to assign to the Verified Access group. */
  tagSpecifications?: TagSpecification[];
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

export const createVerifiedAccessGroupRequestSchema: Schema<CreateVerifiedAccessGroupRequest> =
  s.object<CreateVerifiedAccessGroupRequest>(
    {
      verifiedAccessInstanceId: s.string(),
      description: s.optional(s.string()),
      policyDocument: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationRequestSchema)),
      _keysMap: {
        verifiedAccessInstanceId: "VerifiedAccessInstanceId",
        description: "Description",
        policyDocument: "PolicyDocument",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        sseSpecification: "SseSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
