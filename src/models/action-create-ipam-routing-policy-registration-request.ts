import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateIpamRoutingPolicyRegistrationRequest = {
  /** @default "CreateIpamRoutingPolicyRegistration" */
  action?: "CreateIpamRoutingPolicyRegistration";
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
  /** The IP address prefix in CIDR notation to authorize in the ROA. */
  cidr: string;
  /** The Autonomous System Numbers (ASNs) authorized to originate the prefix. */
  asns: string[];
  /**
   * Specifies whether to permit more specific route announcements than the CIDR prefix. When
   * enabled, ASNs can announce sub-prefixes of the authorized CIDR up to the specified maximum
   * length. Default: false.
   */
  permitMoreSpecificAnnouncements?: boolean;
  /**
   * The maximum prefix length that the ASNs are authorized to announce. Must be greater than or
   * equal to the prefix length of the CIDR. If not specified, defaults to the prefix length of the
   * CIDR (exact match only).
   */
  maxLength?: number;
  /** A description for the routing policy registration. */
  description?: string;
  /**
   * Forces the creation of the routing policy registration even if it conflicts with an announced
   * route. Default: false.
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

export const actionCreateIpamRoutingPolicyRegistrationRequestSchema: Schema<ActionCreateIpamRoutingPolicyRegistrationRequest> =
  s.object<ActionCreateIpamRoutingPolicyRegistrationRequest>(
    {
      action: s.defaulted(
        s.literal("CreateIpamRoutingPolicyRegistration"),
        "CreateIpamRoutingPolicyRegistration",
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
