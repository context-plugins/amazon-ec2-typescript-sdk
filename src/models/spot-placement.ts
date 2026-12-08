import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tenancySpotPlacementSchema, type TenancySpotPlacement } from "./tenancy-spot-placement.js";

export type SpotPlacement = {
  /**
   * The Availability Zone. For example, us-east-2a. [Spot Fleet only] To specify multiple
   * Availability Zones, separate them using commas; for example, "us-east-2a, us-east-2b". Either
   * AvailabilityZone or AvailabilityZoneId must be specified in the request, but not both.
   */
  availabilityZone?: string;
  /** The name of the placement group. */
  groupName?: string;
  /**
   * The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy
   * of dedicated runs on single-tenant hardware. The host tenancy is not supported for Spot
   * Instances.
   */
  tenancy?: TenancySpotPlacement;
  /**
   * The ID of the Availability Zone. For example, use2-az1. [Spot Fleet only] To specify multiple
   * Availability Zones, separate them using commas; for example, "use2-az1, use2-bz1". Either
   * AvailabilityZone or AvailabilityZoneId must be specified in the request, but not both.
   */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotPlacementSchema: Schema<SpotPlacement> = s.object<SpotPlacement>(
  {
    availabilityZone: s.optional(s.string()),
    groupName: s.optional(s.string()),
    tenancy: s.optional(s.lazy(() => tenancySpotPlacementSchema)),
    availabilityZoneId: s.optional(s.string()),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      groupName: "GroupName",
      tenancy: "Tenancy",
      availabilityZoneId: "AvailabilityZoneId",
    },
  },
  { additionalProperties: s.json() },
);
