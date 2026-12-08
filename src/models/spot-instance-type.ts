import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Spot Instance request type. For RunInstances, persistent Spot Instance requests are only
 * supported when the instance interruption behavior is either hibernate or stop.
 */
export const SpotInstanceType = {
  OneTime: "one-time",
  Persistent: "persistent",
} as const;
export type SpotInstanceType = (typeof SpotInstanceType)[keyof typeof SpotInstanceType] | (string & {});

export const spotInstanceTypeSchema: EnumSchema<SpotInstanceType> =
  s.enumOf<SpotInstanceType>(SpotInstanceType);
