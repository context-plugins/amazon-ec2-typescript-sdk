import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateDefaultSubnetRequest = {
  /** @default "CreateDefaultSubnet" */
  action?: "CreateDefaultSubnet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The Availability Zone in which to create the default subnet. Either AvailabilityZone or
   * AvailabilityZoneId must be specified, but not both.
   */
  availabilityZone?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Indicates whether to create an IPv6 only subnet. If you already have a default subnet for this
   * Availability Zone, you must delete it before you can create an IPv6 only subnet.
   */
  ipv6Native?: boolean;
  /**
   * The ID of the Availability Zone. Either AvailabilityZone or AvailabilityZoneId must be
   * specified, but not both.
   */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateDefaultSubnetRequestSchema: Schema<ActionCreateDefaultSubnetRequest> =
  s.object<ActionCreateDefaultSubnetRequest>(
    {
      action: s.defaulted(s.literal("CreateDefaultSubnet"), "CreateDefaultSubnet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      availabilityZone: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      ipv6Native: s.optional(s.boolean()),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityZone: "AvailabilityZone",
        dryRun: "DryRun",
        ipv6Native: "Ipv6Native",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
