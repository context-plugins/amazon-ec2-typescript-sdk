import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of device-based trust provider. This parameter is required when the provider type is
 * device.
 */
export const DeviceTrustProviderTypeVariantQbnwoa = {
  Jamf: "jamf",
  Crowdstrike: "crowdstrike",
  Jumpcloud: "jumpcloud",
} as const;
export type DeviceTrustProviderTypeVariantQbnwoa =
  | (typeof DeviceTrustProviderTypeVariantQbnwoa)[keyof typeof DeviceTrustProviderTypeVariantQbnwoa]
  | (string & {});

export const deviceTrustProviderTypeVariantQbnwoaSchema: EnumSchema<DeviceTrustProviderTypeVariantQbnwoa> =
  s.enumOf<DeviceTrustProviderTypeVariantQbnwoa>(DeviceTrustProviderTypeVariantQbnwoa);
