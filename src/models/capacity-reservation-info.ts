import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tenancyCapacityReservationInfoSchema,
  type TenancyCapacityReservationInfo,
} from "./tenancy-capacity-reservation-info.js";

export type CapacityReservationInfo = {
  /** The instance type for the Capacity Reservation. */
  instanceType?: string;
  /** The Availability Zone for the Capacity Reservation. */
  availabilityZone?: string;
  /** The tenancy of the Capacity Reservation. */
  tenancy?: TenancyCapacityReservationInfo;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationInfoSchema: Schema<CapacityReservationInfo> =
  s.object<CapacityReservationInfo>(
    {
      instanceType: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      tenancy: s.optional(s.lazy(() => tenancyCapacityReservationInfoSchema)),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        instanceType: "InstanceType",
        availabilityZone: "AvailabilityZone",
        tenancy: "Tenancy",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
