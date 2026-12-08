import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeIpamScopeExternalAuthorityConfigurationSchema,
  type TypeIpamScopeExternalAuthorityConfiguration,
} from "./type-ipam-scope-external-authority-configuration.js";

export type IpamScopeExternalAuthorityConfiguration = {
  /**
   * The type of external authority managing this scope. Currently supports Infoblox for integration
   * with Infoblox Universal DDI.
   */
  type?: TypeIpamScopeExternalAuthorityConfiguration;
  /**
   * The identifier for the external resource managing this scope. For Infoblox integrations, this
   * is the Infoblox resource identifier in the format .identity.account...
   */
  externalResourceIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamScopeExternalAuthorityConfigurationSchema: Schema<IpamScopeExternalAuthorityConfiguration> =
  s.object<IpamScopeExternalAuthorityConfiguration>(
    {
      type: s.optional(s.lazy(() => typeIpamScopeExternalAuthorityConfigurationSchema)),
      externalResourceIdentifier: s.optional(s.string()),
      _keysMap: {
        type: "Type",
        externalResourceIdentifier: "ExternalResourceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
