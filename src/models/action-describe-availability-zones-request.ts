import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeAvailabilityZonesRequest = {
  /** @default "DescribeAvailabilityZones" */
  action?: "DescribeAvailabilityZones";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The names of the Availability Zones, Local Zones, and Wavelength Zones. */
  zoneNames?: string[];
  /** The IDs of the Availability Zones, Local Zones, and Wavelength Zones. */
  zoneIds?: string[];
  /**
   * Include all Availability Zones, Local Zones, and Wavelength Zones regardless of your opt-in
   * status. If you do not use this parameter, the results include only the zones for the Regions
   * where you have chosen the option to opt in.
   */
  allAvailabilityZones?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. group-long-name - The long name of the zone group for the Availability Zone (for
   * example, US West (Oregon) 1), the Local Zone (for example, for Zone group us-west-2-lax-1, it
   * is US West (Los Angeles), or the Wavelength Zone (for example, for Zone group us-east-1-wl1, it
   * is US East (Verizon). group-name - The name of the zone group for the Availability Zone (for
   * example, us-east-1-zg-1), the Local Zone (for example, us-west-2-lax-1), or the Wavelength Zone
   * (for example, us-east-1-wl1). message - The Zone message. opt-in-status - The opt-in status
   * (opted-in | not-opted-in | opt-in-n
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeAvailabilityZonesRequestSchema: Schema<ActionDescribeAvailabilityZonesRequest> =
  s.object<ActionDescribeAvailabilityZonesRequest>(
    {
      action: s.defaulted(s.literal("DescribeAvailabilityZones"), "DescribeAvailabilityZones"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      zoneNames: s.optional(s.array(s.string())),
      zoneIds: s.optional(s.array(s.string())),
      allAvailabilityZones: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        zoneNames: "ZoneNames",
        zoneIds: "ZoneIds",
        allAvailabilityZones: "AllAvailabilityZones",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
