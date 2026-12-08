import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of traffic to monitor (accepted traffic, rejected traffic, or all traffic). This
 * parameter is not supported for transit gateway or Cloud WAN resource types. It is required for
 * the other resource types.
 */
export const TrafficType = {
  Accept: "ACCEPT",
  Reject: "REJECT",
  All: "ALL",
} as const;
export type TrafficType = (typeof TrafficType)[keyof typeof TrafficType] | (string & {});

export const trafficTypeSchema: EnumSchema<TrafficType> = s.enumOf<TrafficType>(TrafficType);
