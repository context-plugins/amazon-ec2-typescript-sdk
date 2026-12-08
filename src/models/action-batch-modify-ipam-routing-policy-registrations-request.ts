import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionBatchModifyIpamRoutingPolicyRegistrationsRequest = {
  /** @default "BatchModifyIpamRoutingPolicyRegistrations" */
  action?: "BatchModifyIpamRoutingPolicyRegistrations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM internet registry association. */
  ipamInternetRegistryAssociationId: string;
  /** The batch modifications to apply, in JSON format. */
  deltaJson: string;
  /**
   * Forces the batch modification even if individual changes conflict with announced routes.
   * Default: false.
   */
  force?: boolean;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, the operation ignores the request, but does not
   * return an error.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionBatchModifyIpamRoutingPolicyRegistrationsRequestSchema: Schema<ActionBatchModifyIpamRoutingPolicyRegistrationsRequest> =
  s.object<ActionBatchModifyIpamRoutingPolicyRegistrationsRequest>(
    {
      action: s.defaulted(
        s.literal("BatchModifyIpamRoutingPolicyRegistrations"),
        "BatchModifyIpamRoutingPolicyRegistrations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamInternetRegistryAssociationId: s.string(),
      deltaJson: s.string(),
      force: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamInternetRegistryAssociationId: "IpamInternetRegistryAssociationId",
        deltaJson: "DeltaJson",
        force: "Force",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
