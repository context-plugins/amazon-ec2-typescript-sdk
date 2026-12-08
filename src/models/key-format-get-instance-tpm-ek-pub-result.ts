import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The public endorsement key format. */
export const KeyFormatGetInstanceTpmEkPubResult = {
  Der: "der",
  Tpmt: "tpmt",
} as const;
export type KeyFormatGetInstanceTpmEkPubResult =
  | (typeof KeyFormatGetInstanceTpmEkPubResult)[keyof typeof KeyFormatGetInstanceTpmEkPubResult]
  | (string & {});

export const keyFormatGetInstanceTpmEkPubResultSchema: EnumSchema<KeyFormatGetInstanceTpmEkPubResult> =
  s.enumOf<KeyFormatGetInstanceTpmEkPubResult>(KeyFormatGetInstanceTpmEkPubResult);
