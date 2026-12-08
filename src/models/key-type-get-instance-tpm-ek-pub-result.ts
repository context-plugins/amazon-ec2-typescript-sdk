import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The public endorsement key type. */
export const KeyTypeGetInstanceTpmEkPubResult = {
  Rsa2048: "rsa-2048",
  EccSecP384: "ecc-sec-p384",
} as const;
export type KeyTypeGetInstanceTpmEkPubResult =
  | (typeof KeyTypeGetInstanceTpmEkPubResult)[keyof typeof KeyTypeGetInstanceTpmEkPubResult]
  | (string & {});

export const keyTypeGetInstanceTpmEkPubResultSchema: EnumSchema<KeyTypeGetInstanceTpmEkPubResult> =
  s.enumOf<KeyTypeGetInstanceTpmEkPubResult>(KeyTypeGetInstanceTpmEkPubResult);
