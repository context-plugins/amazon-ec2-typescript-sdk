import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceOptionsSchema, type DeviceOptions } from "./device-options.js";
import { deviceTrustProviderTypeSchema, type DeviceTrustProviderType } from "./device-trust-provider-type.js";
import {
  nativeApplicationOidcOptionsSchema,
  type NativeApplicationOidcOptions,
} from "./native-application-oidc-options.js";
import { oidcOptionsSchema, type OidcOptions } from "./oidc-options.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  trustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApiSchema,
  type TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi,
} from "./trust-provider-type-amazon-elastic-compute-cloud-verified-access-trust-provider-api.js";
import { userTrustProviderTypeSchema, type UserTrustProviderType } from "./user-trust-provider-type.js";
import {
  verifiedAccessSseSpecificationResponseSchema,
  type VerifiedAccessSseSpecificationResponse,
} from "./verified-access-sse-specification-response.js";

export type VerifiedAccessTrustProvider = {
  /** The ID of the Amazon Web Services Verified Access trust provider. */
  verifiedAccessTrustProviderId?: string;
  /** A description for the Amazon Web Services Verified Access trust provider. */
  description?: string;
  /** The type of Verified Access trust provider. */
  trustProviderType?: TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApi;
  /** The type of user-based trust provider. */
  userTrustProviderType?: UserTrustProviderType;
  /** The type of device-based trust provider. */
  deviceTrustProviderType?: DeviceTrustProviderType;
  oidcOptions?: OidcOptions;
  deviceOptions?: DeviceOptions;
  /** The identifier to be used when working with policy rules. */
  policyReferenceName?: string;
  /** The creation time. */
  creationTime?: string;
  /** The last updated time. */
  lastUpdatedTime?: string;
  /** The tags. */
  tags?: Tag[];
  sseSpecification?: VerifiedAccessSseSpecificationResponse;
  nativeApplicationOidcOptions?: NativeApplicationOidcOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessTrustProviderSchema: Schema<VerifiedAccessTrustProvider> =
  s.object<VerifiedAccessTrustProvider>(
    {
      verifiedAccessTrustProviderId: s.optional(s.string()),
      description: s.optional(s.string()),
      trustProviderType: s.optional(
        s.lazy(() => trustProviderTypeAmazonElasticComputeCloudVerifiedAccessTrustProviderApiSchema),
      ),
      userTrustProviderType: s.optional(s.lazy(() => userTrustProviderTypeSchema)),
      deviceTrustProviderType: s.optional(s.lazy(() => deviceTrustProviderTypeSchema)),
      oidcOptions: s.optional(s.lazy(() => oidcOptionsSchema)),
      deviceOptions: s.optional(s.lazy(() => deviceOptionsSchema)),
      policyReferenceName: s.optional(s.string()),
      creationTime: s.optional(s.string()),
      lastUpdatedTime: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationResponseSchema)),
      nativeApplicationOidcOptions: s.optional(s.lazy(() => nativeApplicationOidcOptionsSchema)),
      _keysMap: {
        verifiedAccessTrustProviderId: "VerifiedAccessTrustProviderId",
        description: "Description",
        trustProviderType: "TrustProviderType",
        userTrustProviderType: "UserTrustProviderType",
        deviceTrustProviderType: "DeviceTrustProviderType",
        oidcOptions: "OidcOptions",
        deviceOptions: "DeviceOptions",
        policyReferenceName: "PolicyReferenceName",
        creationTime: "CreationTime",
        lastUpdatedTime: "LastUpdatedTime",
        tags: "Tags",
        sseSpecification: "SseSpecification",
        nativeApplicationOidcOptions: "NativeApplicationOidcOptions",
      },
    },
    { additionalProperties: s.json() },
  );
