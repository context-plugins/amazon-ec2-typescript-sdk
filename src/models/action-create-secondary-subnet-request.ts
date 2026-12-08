import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateSecondarySubnetRequest = {
  /** @default "CreateSecondarySubnet" */
  action?: "CreateSecondarySubnet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /**
   * The Availability Zone for the secondary subnet. You cannot specify both AvailabilityZone and
   * AvailabilityZoneId in the same request.
   */
  availabilityZone?: string;
  /**
   * The ID of the Availability Zone for the secondary subnet. This option is preferred over
   * AvailabilityZone as it provides a consistent identifier across Amazon Web Services accounts.
   * You cannot specify both AvailabilityZone and AvailabilityZoneId in the same request.
   */
  availabilityZoneId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The IPv4 CIDR block for the secondary subnet. The CIDR block size must be between /12 and /28.
   */
  ipv4CidrBlock: string;
  /** The ID of the secondary network in which to create the secondary subnet. */
  secondaryNetworkId: string;
  /** The tags to assign to the secondary subnet. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateSecondarySubnetRequestSchema: Schema<ActionCreateSecondarySubnetRequest> =
  s.object<ActionCreateSecondarySubnetRequest>(
    {
      action: s.defaulted(s.literal("CreateSecondarySubnet"), "CreateSecondarySubnet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      ipv4CidrBlock: s.string(),
      secondaryNetworkId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        dryRun: "DryRun",
        ipv4CidrBlock: "Ipv4CidrBlock",
        secondaryNetworkId: "SecondaryNetworkId",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
