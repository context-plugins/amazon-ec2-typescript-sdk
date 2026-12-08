import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of traffic to assign to the rule. */
export const TrafficDirectionVariantAdwutu = {
  Ingress: "ingress",
  Egress: "egress",
} as const;
export type TrafficDirectionVariantAdwutu =
  | (typeof TrafficDirectionVariantAdwutu)[keyof typeof TrafficDirectionVariantAdwutu]
  | (string & {});

export const trafficDirectionVariantAdwutuSchema: EnumSchema<TrafficDirectionVariantAdwutu> =
  s.enumOf<TrafficDirectionVariantAdwutu>(TrafficDirectionVariantAdwutu);
