import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The RPKI validation status of the route. Possible values: valid - The route has a matching ROA
 * that covers the prefix and origin ASN. invalid - The route has a ROA for the prefix, but the
 * origin ASN or prefix length does not match. unknown - No ROA exists for the prefix, so RPKI
 * validation cannot be performed.
 */
export const RpkiStatus = {
  Valid: "valid",
  Invalid: "invalid",
  Unknown: "unknown",
} as const;
export type RpkiStatus = (typeof RpkiStatus)[keyof typeof RpkiStatus] | (string & {});

export const rpkiStatusSchema: EnumSchema<RpkiStatus> = s.enumOf<RpkiStatus>(RpkiStatus);
