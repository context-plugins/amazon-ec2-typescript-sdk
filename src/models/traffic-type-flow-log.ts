import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of traffic captured for the flow log. */
export const TrafficTypeFlowLog = {
  Accept: "ACCEPT",
  Reject: "REJECT",
  All: "ALL",
} as const;
export type TrafficTypeFlowLog = (typeof TrafficTypeFlowLog)[keyof typeof TrafficTypeFlowLog] | (string & {});

export const trafficTypeFlowLogSchema: EnumSchema<TrafficTypeFlowLog> =
  s.enumOf<TrafficTypeFlowLog>(TrafficTypeFlowLog);
