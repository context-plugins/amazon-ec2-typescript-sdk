import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpEndpointAmazonElasticComputeCloudOperationsApiSchema,
  type HttpEndpointAmazonElasticComputeCloudOperationsApi,
} from "./http-endpoint-amazon-elastic-compute-cloud-operations-api.js";
import {
  httpTokensAmazonElasticComputeCloudOperationsApiSchema,
  type HttpTokensAmazonElasticComputeCloudOperationsApi,
} from "./http-tokens-amazon-elastic-compute-cloud-operations-api.js";
import { httpTokensEnforcedSchema, type HttpTokensEnforced } from "./http-tokens-enforced.js";
import {
  instanceMetadataTagsAmazonElasticComputeCloudOperationsApiSchema,
  type InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi,
} from "./instance-metadata-tags-amazon-elastic-compute-cloud-operations-api.js";
import {
  managedByInstanceMetadataDefaultsResponseSchema,
  type ManagedByInstanceMetadataDefaultsResponse,
} from "./managed-by-instance-metadata-defaults-response.js";

export type InstanceMetadataDefaultsResponse = {
  /**
   * Indicates whether IMDSv2 is required. optional – IMDSv2 is optional, which means that you can
   * use either IMDSv2 or IMDSv1. required – IMDSv2 is required, which means that IMDSv1 is
   * disabled, and you must use IMDSv2.
   */
  httpTokens?: HttpTokensAmazonElasticComputeCloudOperationsApi;
  /** The maximum number of hops that the metadata token can travel. */
  httpPutResponseHopLimit?: number;
  /**
   * Indicates whether the IMDS endpoint for an instance is enabled or disabled. When disabled, the
   * instance metadata can't be accessed.
   */
  httpEndpoint?: HttpEndpointAmazonElasticComputeCloudOperationsApi;
  /**
   * Indicates whether access to instance tags from the instance metadata is enabled or disabled.
   * For more information, see View tags for your EC2 instances using instance metadata in the
   * Amazon EC2 User Guide.
   */
  instanceMetadataTags?: InstanceMetadataTagsAmazonElasticComputeCloudOperationsApi;
  /**
   * The entity that manages the IMDS default settings. Possible values include: account - The IMDS
   * default settings are managed by the account. declarative-policy - The IMDS default settings are
   * managed by a declarative policy and can't be modified by the account.
   */
  managedBy?: ManagedByInstanceMetadataDefaultsResponse;
  /** The customized exception message that is specified in the declarative policy. */
  managedExceptionMessage?: string;
  /**
   * Indicates whether to enforce the requirement of IMDSv2 on an instance at the time of launch.
   * When enforcement is enabled, the instance can't launch unless IMDSv2 (HttpTokens) is set to
   * required.
   */
  httpTokensEnforced?: HttpTokensEnforced;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMetadataDefaultsResponseSchema: Schema<InstanceMetadataDefaultsResponse> =
  s.object<InstanceMetadataDefaultsResponse>(
    {
      httpTokens: s.optional(s.lazy(() => httpTokensAmazonElasticComputeCloudOperationsApiSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointAmazonElasticComputeCloudOperationsApiSchema)),
      instanceMetadataTags: s.optional(
        s.lazy(() => instanceMetadataTagsAmazonElasticComputeCloudOperationsApiSchema),
      ),
      managedBy: s.optional(s.lazy(() => managedByInstanceMetadataDefaultsResponseSchema)),
      managedExceptionMessage: s.optional(s.string()),
      httpTokensEnforced: s.optional(s.lazy(() => httpTokensEnforcedSchema)),
      _keysMap: {
        httpTokens: "HttpTokens",
        httpPutResponseHopLimit: "HttpPutResponseHopLimit",
        httpEndpoint: "HttpEndpoint",
        instanceMetadataTags: "InstanceMetadataTags",
        managedBy: "ManagedBy",
        managedExceptionMessage: "ManagedExceptionMessage",
        httpTokensEnforced: "HttpTokensEnforced",
      },
    },
    { additionalProperties: s.json() },
  );
