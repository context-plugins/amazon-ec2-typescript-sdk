import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DeviceTrustProvider = {
  Jamf: "jamf",
  Crowdstrike: "crowdstrike",
  Jumpcloud: "jumpcloud",
} as const;
export type DeviceTrustProvider =
  | (typeof DeviceTrustProvider)[keyof typeof DeviceTrustProvider]
  | (string & {});

export const deviceTrustProviderSchema: EnumSchema<DeviceTrustProvider> =
  s.enumOf<DeviceTrustProvider>(DeviceTrustProvider);
