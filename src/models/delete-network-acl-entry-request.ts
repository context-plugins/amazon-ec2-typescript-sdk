import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkAclEntryRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network ACL. */
  networkAclId: string;
  /** The rule number of the entry to delete. */
  ruleNumber: number;
  /** Indicates whether the rule is an egress rule. */
  egress: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkAclEntryRequestSchema: Schema<DeleteNetworkAclEntryRequest> =
  s.object<DeleteNetworkAclEntryRequest>(
    {
      dryRun: s.optional(s.boolean()),
      networkAclId: s.string(),
      ruleNumber: s.int(),
      egress: s.boolean(),
      _keysMap: {
        dryRun: "DryRun",
        networkAclId: "NetworkAclId",
        ruleNumber: "RuleNumber",
        egress: "Egress",
      },
    },
    { additionalProperties: s.json() },
  );
