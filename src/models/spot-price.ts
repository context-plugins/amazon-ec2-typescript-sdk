import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeVariantZyktkeSchema,
  type InstanceTypeVariantZyktke,
} from "./instance-type-variant-zyktke.js";
import {
  productDescriptionSpotPriceSchema,
  type ProductDescriptionSpotPrice,
} from "./product-description-spot-price.js";

export type SpotPrice = {
  /** The Availability Zone. */
  availabilityZone?: string;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  /** The instance type. */
  instanceType?: InstanceTypeVariantZyktke;
  /** A general description of the AMI. */
  productDescription?: ProductDescriptionSpotPrice;
  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not
   * recommend using this parameter because it can lead to increased interruptions. If you do not
   * specify this parameter, you will pay the current Spot price. If you specify a maximum price,
   * your instances will be interrupted more frequently than if you do not specify this parameter.
   */
  spotPrice?: string;
  /**
   * The date and time the request was created, in UTC format (for example, YYYY-MM-DDTHH:MM:SSZ).
   */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotPriceSchema: Schema<SpotPrice> = s.object<SpotPrice>(
  {
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    instanceType: s.optional(s.lazy(() => instanceTypeVariantZyktkeSchema)),
    productDescription: s.optional(s.lazy(() => productDescriptionSpotPriceSchema)),
    spotPrice: s.optional(s.string()),
    timestamp: s.optional(s.dateTime()),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      instanceType: "InstanceType",
      productDescription: "ProductDescription",
      spotPrice: "SpotPrice",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
