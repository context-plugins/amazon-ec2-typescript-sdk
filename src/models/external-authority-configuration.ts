import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonElasticComputeCloudIpamScopeApiSchema,
  type TypeAmazonElasticComputeCloudIpamScopeApi,
} from "./type-amazon-elastic-compute-cloud-ipam-scope-api.js";

export type ExternalAuthorityConfiguration = {
  /** The type of external authority. */
  type?: TypeAmazonElasticComputeCloudIpamScopeApi;
  /**
   * The identifier for the external resource managing this scope. For Infoblox integrations, this
   * is the Infoblox resource identifier in the format .identity.account...
   */
  externalResourceIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalAuthorityConfigurationSchema: Schema<ExternalAuthorityConfiguration> =
  s.object<ExternalAuthorityConfiguration>(
    {
      type: s.optional(s.lazy(() => typeAmazonElasticComputeCloudIpamScopeApiSchema)),
      externalResourceIdentifier: s.optional(s.string()),
      _keysMap: {
        type: "Type",
        externalResourceIdentifier: "ExternalResourceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
