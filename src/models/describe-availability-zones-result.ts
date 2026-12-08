import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneSchema, type AvailabilityZone } from "./availability-zone.js";

export type DescribeAvailabilityZonesResult = {
  /** Information about the Availability Zones, Local Zones, and Wavelength Zones. */
  availabilityZones?: AvailabilityZone[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAvailabilityZonesResultSchema: Schema<DescribeAvailabilityZonesResult> =
  s.object<DescribeAvailabilityZonesResult>(
    {
      availabilityZones: s.optional(s.array(s.lazy(() => availabilityZoneSchema))),
      _keysMap: {
        availabilityZones: "AvailabilityZones",
      },
    },
    { additionalProperties: s.json() },
  );
