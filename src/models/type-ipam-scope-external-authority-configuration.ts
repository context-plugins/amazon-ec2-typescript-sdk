import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of external authority managing this scope. Currently supports Infoblox for integration
 * with Infoblox Universal DDI.
 */
export const TypeIpamScopeExternalAuthorityConfiguration = {
  Infoblox: "infoblox",
} as const;
export type TypeIpamScopeExternalAuthorityConfiguration =
  | (typeof TypeIpamScopeExternalAuthorityConfiguration)[keyof typeof TypeIpamScopeExternalAuthorityConfiguration]
  | (string & {});

export const typeIpamScopeExternalAuthorityConfigurationSchema: EnumSchema<TypeIpamScopeExternalAuthorityConfiguration> =
  s.enumOf<TypeIpamScopeExternalAuthorityConfiguration>(TypeIpamScopeExternalAuthorityConfiguration);
