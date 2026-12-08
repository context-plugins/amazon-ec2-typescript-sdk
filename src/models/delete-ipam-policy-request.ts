import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIpamPolicyRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM policy to delete. */
  ipamPolicyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamPolicyRequestSchema: Schema<DeleteIpamPolicyRequest> =
  s.object<DeleteIpamPolicyRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamPolicyId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        ipamPolicyId: "IpamPolicyId",
      },
    },
    { additionalProperties: s.json() },
  );
