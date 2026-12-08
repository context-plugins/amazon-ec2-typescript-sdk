import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceConfigurationSchema, type ServiceConfiguration } from "./service-configuration.js";

export type DescribeVpcEndpointServiceConfigurationsResult = {
  /** Information about the services. */
  serviceConfigurations?: ServiceConfiguration[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointServiceConfigurationsResultSchema: Schema<DescribeVpcEndpointServiceConfigurationsResult> =
  s.object<DescribeVpcEndpointServiceConfigurationsResult>(
    {
      serviceConfigurations: s.optional(s.array(s.lazy(() => serviceConfigurationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        serviceConfigurations: "ServiceConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
