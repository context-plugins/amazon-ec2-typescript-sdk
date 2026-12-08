import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteNetworkAclEntryRequest = {
  /** @default "DeleteNetworkAclEntry" */
  action?: "DeleteNetworkAclEntry";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDeleteNetworkAclEntryRequestSchema: Schema<ActionDeleteNetworkAclEntryRequest> =
  s.object<ActionDeleteNetworkAclEntryRequest>(
    {
      action: s.defaulted(s.literal("DeleteNetworkAclEntry"), "DeleteNetworkAclEntry"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      networkAclId: s.string(),
      ruleNumber: s.int(),
      egress: s.boolean(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        networkAclId: "NetworkAclId",
        ruleNumber: "RuleNumber",
        egress: "Egress",
      },
    },
    { additionalProperties: s.json() },
  );
