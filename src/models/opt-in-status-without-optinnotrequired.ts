import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to opt in to the zone group. The only valid value is opted-in. You must contact
 * Amazon Web Services Support to opt out of a Local Zone or Wavelength Zone group.
 */
export const OptInStatusWithoutOptinnotrequired = {
  OptedIn: "opted-in",
  NotOptedIn: "not-opted-in",
} as const;
export type OptInStatusWithoutOptinnotrequired =
  | (typeof OptInStatusWithoutOptinnotrequired)[keyof typeof OptInStatusWithoutOptinnotrequired]
  | (string & {});

export const optInStatusWithoutOptinnotrequiredSchema: EnumSchema<OptInStatusWithoutOptinnotrequired> =
  s.enumOf<OptInStatusWithoutOptinnotrequired>(OptInStatusWithoutOptinnotrequired);
