import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of device-based trust provider. */
export const DeviceTrustProviderType = {
  Jamf: "jamf",
  Crowdstrike: "crowdstrike",
  Jumpcloud: "jumpcloud",
} as const;
export type DeviceTrustProviderType =
  | (typeof DeviceTrustProviderType)[keyof typeof DeviceTrustProviderType]
  | (string & {});

export const deviceTrustProviderTypeSchema: EnumSchema<DeviceTrustProviderType> =
  s.enumOf<DeviceTrustProviderType>(DeviceTrustProviderType);
