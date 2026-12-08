import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceTrustProviderTypeSchema, type DeviceTrustProviderType } from "./device-trust-provider-type.js";
import {
  trustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApiSchema,
  type TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi,
} from "./trust-provider-type-amazon-elastic-compute-cloud-verified-access-instance-api.js";
import { userTrustProviderTypeSchema, type UserTrustProviderType } from "./user-trust-provider-type.js";

export type VerifiedAccessTrustProviderCondensed = {
  /** The ID of the trust provider. */
  verifiedAccessTrustProviderId?: string;
  /** The description of trust provider. */
  description?: string;
  /** The type of trust provider (user- or device-based). */
  trustProviderType?: TrustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApi;
  /** The type of user-based trust provider. */
  userTrustProviderType?: UserTrustProviderType;
  /** The type of device-based trust provider. */
  deviceTrustProviderType?: DeviceTrustProviderType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessTrustProviderCondensedSchema: Schema<VerifiedAccessTrustProviderCondensed> =
  s.object<VerifiedAccessTrustProviderCondensed>(
    {
      verifiedAccessTrustProviderId: s.optional(s.string()),
      description: s.optional(s.string()),
      trustProviderType: s.optional(
        s.lazy(() => trustProviderTypeAmazonElasticComputeCloudVerifiedAccessInstanceApiSchema),
      ),
      userTrustProviderType: s.optional(s.lazy(() => userTrustProviderTypeSchema)),
      deviceTrustProviderType: s.optional(s.lazy(() => deviceTrustProviderTypeSchema)),
      _keysMap: {
        verifiedAccessTrustProviderId: "VerifiedAccessTrustProviderId",
        description: "Description",
        trustProviderType: "TrustProviderType",
        userTrustProviderType: "UserTrustProviderType",
        deviceTrustProviderType: "DeviceTrustProviderType",
      },
    },
    { additionalProperties: s.json() },
  );
