import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReasonCode = {
  InstanceStuckInState: "instance-stuck-in-state",
  Unresponsive: "unresponsive",
  NotAcceptingCredentials: "not-accepting-credentials",
  PasswordNotAvailable: "password-not-available",
  PerformanceNetwork: "performance-network",
  PerformanceInstanceStore: "performance-instance-store",
  PerformanceEbsVolume: "performance-ebs-volume",
  PerformanceOther: "performance-other",
  Other: "other",
} as const;
export type ReasonCode = (typeof ReasonCode)[keyof typeof ReasonCode] | (string & {});

export const reasonCodeSchema: EnumSchema<ReasonCode> = s.enumOf<ReasonCode>(ReasonCode);
