import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplaceNetworkAclAssociationRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the current association between the original network ACL and the subnet. */
  associationId: string;
  /** The ID of the new network ACL to associate with the subnet. */
  networkAclId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceNetworkAclAssociationRequestSchema: Schema<ReplaceNetworkAclAssociationRequest> =
  s.object<ReplaceNetworkAclAssociationRequest>(
    {
      dryRun: s.optional(s.boolean()),
      associationId: s.string(),
      networkAclId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        associationId: "AssociationId",
        networkAclId: "NetworkAclId",
      },
    },
    { additionalProperties: s.json() },
  );
