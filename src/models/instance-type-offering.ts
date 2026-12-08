import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeVariantZahtdqSchema,
  type InstanceTypeVariantZahtdq,
} from "./instance-type-variant-zahtdq.js";
import {
  locationTypeInstanceTypeOfferingSchema,
  type LocationTypeInstanceTypeOffering,
} from "./location-type-instance-type-offering.js";

export type InstanceTypeOffering = {
  /** The instance type. For more information, see Instance types in the Amazon EC2 User Guide. */
  instanceType?: InstanceTypeVariantZahtdq;
  /** The location type. */
  locationType?: LocationTypeInstanceTypeOffering;
  /**
   * The identifier for the location. This depends on the location type. For example, if the
   * location type is region, the location is the Region code (for example, us-east-2.)
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeOfferingSchema: Schema<InstanceTypeOffering> = s.object<InstanceTypeOffering>(
  {
    instanceType: s.optional(s.lazy(() => instanceTypeVariantZahtdqSchema)),
    locationType: s.optional(s.lazy(() => locationTypeInstanceTypeOfferingSchema)),
    location: s.optional(s.string()),
    _keysMap: {
      instanceType: "InstanceType",
      locationType: "LocationType",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
