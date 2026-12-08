import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApiSchema,
  type StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi,
} from "./state-amazon-elastic-compute-cloud-vpc-endpoint-service-configuration-api.js";

export type PrivateDnsNameConfiguration = {
  /**
   * The verification state of the VPC endpoint service. Consumers of the endpoint service can use
   * the private name only when the state is verified.
   */
  state?: StateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApi;
  /** The endpoint service verification type, for example TXT. */
  type?: string;
  /**
   * The value the service provider adds to the private DNS name domain record before verification.
   */
  value?: string;
  /**
   * The name of the record subdomain the service provider needs to create. The service provider
   * adds the value text to the name.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsNameConfigurationSchema: Schema<PrivateDnsNameConfiguration> =
  s.object<PrivateDnsNameConfiguration>(
    {
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudVpcEndpointServiceConfigurationApiSchema)),
      type: s.optional(s.string()),
      value: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        state: "State",
        type: "Type",
        value: "Value",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
