import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamRoutingPolicyRegistrationRequest = {
  /** @default "DeleteIpamRoutingPolicyRegistration" */
  action?: "DeleteIpamRoutingPolicyRegistration";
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
  /**
   * The IP address prefix in CIDR notation identifying the routing policy registration to delete.
   */
  cidr: string;
  /** Forces the deletion even if it conflicts with an announced route. Default: false. */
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

export const actionDeleteIpamRoutingPolicyRegistrationRequestSchema: Schema<ActionDeleteIpamRoutingPolicyRegistrationRequest> =
  s.object<ActionDeleteIpamRoutingPolicyRegistrationRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteIpamRoutingPolicyRegistration"),
        "DeleteIpamRoutingPolicyRegistration",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamInternetRegistryAssociationId: s.string(),
      cidr: s.string(),
      force: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamInternetRegistryAssociationId: "IpamInternetRegistryAssociationId",
        cidr: "Cidr",
        force: "Force",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
