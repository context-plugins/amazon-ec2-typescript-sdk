import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source resource type. */
export const ResourceTypeWithoutCapacityreservation = {
  Vpc: "vpc",
} as const;
export type ResourceTypeWithoutCapacityreservation =
  | (typeof ResourceTypeWithoutCapacityreservation)[keyof typeof ResourceTypeWithoutCapacityreservation]
  | (string & {});

export const resourceTypeWithoutCapacityreservationSchema: EnumSchema<ResourceTypeWithoutCapacityreservation> =
  s.enumOf<ResourceTypeWithoutCapacityreservation>(ResourceTypeWithoutCapacityreservation);
