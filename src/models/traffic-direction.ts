import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The traffic direction assigned to the Traffic Mirror rule. */
export const TrafficDirection = {
  Ingress: "ingress",
  Egress: "egress",
} as const;
export type TrafficDirection = (typeof TrafficDirection)[keyof typeof TrafficDirection] | (string & {});

export const trafficDirectionSchema: EnumSchema<TrafficDirection> =
  s.enumOf<TrafficDirection>(TrafficDirection);
