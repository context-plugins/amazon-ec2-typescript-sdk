import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateIpamPolicyRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to assign to the IPAM policy. */
  tagSpecifications?: TagSpecification[];
  /** A unique, case-sensitive identifier to ensure the idempotency of the request. */
  clientToken?: string;
  /** The ID of the IPAM for which you're creating the policy. */
  ipamId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIpamPolicyRequestSchema: Schema<CreateIpamPolicyRequest> =
  s.object<CreateIpamPolicyRequest>(
    {
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      ipamId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        ipamId: "IpamId",
      },
    },
    { additionalProperties: s.json() },
  );
