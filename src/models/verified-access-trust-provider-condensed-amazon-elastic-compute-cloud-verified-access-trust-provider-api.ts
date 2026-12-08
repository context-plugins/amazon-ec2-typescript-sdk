import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceTrustProviderTypeSchema, type DeviceTrustProviderType } from "./device-trust-provider-type.js";
import {
  trustProviderTypeVerifiedAccessTrustProviderCondensedSchema,
  type TrustProviderTypeVerifiedAccessTrustProviderCondensed,
} from "./trust-provider-type-verified-access-trust-provider-condensed.js";
import { userTrustProviderTypeSchema, type UserTrustProviderType } from "./user-trust-provider-type.js";

export type VerifiedAccessTrustProviderCondensedAmazonElasticComputeCloudVerifiedAccessTrustProviderApi = {
  /** The ID of the trust provider. */
  verifiedAccessTrustProviderId?: string;
  /** The description of trust provider. */
  description?: string;
  /** The type of trust provider (user- or device-based). */
  trustProviderType?: TrustProviderTypeVerifiedAccessTrustProviderCondensed;
  /** The type of user-based trust provider. */
  userTrustProviderType?: UserTrustProviderType;
  /** The type of device-based trust provider. */
  deviceTrustProviderType?: DeviceTrustProviderType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessTrustProviderCondensedAmazonElasticComputeCloudVerifiedAccessTrustProviderApiSchema: Schema<VerifiedAccessTrustProviderCondensedAmazonElasticComputeCloudVerifiedAccessTrustProviderApi> =
  s.object<VerifiedAccessTrustProviderCondensedAmazonElasticComputeCloudVerifiedAccessTrustProviderApi>(
    {
      verifiedAccessTrustProviderId: s.optional(s.string()),
      description: s.optional(s.string()),
      trustProviderType: s.optional(
        s.lazy(() => trustProviderTypeVerifiedAccessTrustProviderCondensedSchema),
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
