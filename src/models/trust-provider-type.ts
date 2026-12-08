import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the device trust provider. Possible values include: crowdstrike - CrowdStrike device
 * trust provider. jamf - Jamf device trust provider. jumpcloud - JumpCloud device trust provider.
 */
export const TrustProviderType = {
  Crowdstrike: "crowdstrike",
  Jamf: "jamf",
  Jumpcloud: "jumpcloud",
} as const;
export type TrustProviderType = (typeof TrustProviderType)[keyof typeof TrustProviderType] | (string & {});

export const trustProviderTypeSchema: EnumSchema<TrustProviderType> =
  s.enumOf<TrustProviderType>(TrustProviderType);
