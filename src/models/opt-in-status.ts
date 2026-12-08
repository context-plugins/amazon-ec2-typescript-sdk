import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For Availability Zones, this parameter always has the value of opt-in-not-required. For Local
 * Zones and Wavelength Zones, this parameter is the opt-in status. The possible values are opted-in
 * and not-opted-in.
 */
export const OptInStatus = {
  OptInNotRequired: "opt-in-not-required",
  OptedIn: "opted-in",
  NotOptedIn: "not-opted-in",
} as const;
export type OptInStatus = (typeof OptInStatus)[keyof typeof OptInStatus] | (string & {});

export const optInStatusSchema: EnumSchema<OptInStatus> = s.enumOf<OptInStatus>(OptInStatus);
