import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyIpamRoutingPolicyRegistrationRequest = {
  /** @default "ModifyIpamRoutingPolicyRegistration" */
  action?: "ModifyIpamRoutingPolicyRegistration";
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
   * The IP address prefix in CIDR notation identifying the routing policy registration to modify.
   */
  cidr: string;
  /** The updated list of Autonomous System Numbers (ASNs) authorized to originate the prefix. */
  asns: string[];
  /**
   * Specifies whether to permit more specific route announcements than the CIDR prefix. Default:
   * false.
   */
  permitMoreSpecificAnnouncements?: boolean;
  /**
   * The new maximum prefix length that the ASNs are authorized to announce. Must be greater than or
   * equal to the prefix length of the CIDR.
   */
  maxLength?: number;
  /** A new description for the routing policy registration. */
  description?: string;
  /** Forces the modification even if it conflicts with an announced route. Default: false. */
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

export const actionModifyIpamRoutingPolicyRegistrationRequestSchema: Schema<ActionModifyIpamRoutingPolicyRegistrationRequest> =
  s.object<ActionModifyIpamRoutingPolicyRegistrationRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyIpamRoutingPolicyRegistration"),
        "ModifyIpamRoutingPolicyRegistration",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamInternetRegistryAssociationId: s.string(),
      cidr: s.string(),
      asns: s.array(s.string()),
      permitMoreSpecificAnnouncements: s.optional(s.boolean()),
      maxLength: s.optional(s.int()),
      description: s.optional(s.string()),
      force: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamInternetRegistryAssociationId: "IpamInternetRegistryAssociationId",
        cidr: "Cidr",
        asns: "Asns",
        permitMoreSpecificAnnouncements: "PermitMoreSpecificAnnouncements",
        maxLength: "MaxLength",
        description: "Description",
        force: "Force",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
