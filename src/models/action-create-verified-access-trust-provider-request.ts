import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createVerifiedAccessNativeApplicationOidcOptionsSchema,
  type CreateVerifiedAccessNativeApplicationOidcOptions,
} from "./create-verified-access-native-application-oidc-options.js";
import {
  createVerifiedAccessTrustProviderDeviceOptionsSchema,
  type CreateVerifiedAccessTrustProviderDeviceOptions,
} from "./create-verified-access-trust-provider-device-options.js";
import {
  createVerifiedAccessTrustProviderOidcOptionsSchema,
  type CreateVerifiedAccessTrustProviderOidcOptions,
} from "./create-verified-access-trust-provider-oidc-options.js";
import {
  deviceTrustProviderTypeVariantQbnwoaSchema,
  type DeviceTrustProviderTypeVariantQbnwoa,
} from "./device-trust-provider-type-variant-qbnwoa.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  trustProviderTypeVariantRzojqlSchema,
  type TrustProviderTypeVariantRzojql,
} from "./trust-provider-type-variant-rzojql.js";
import {
  userTrustProviderTypeVariantUbzhqmSchema,
  type UserTrustProviderTypeVariantUbzhqm,
} from "./user-trust-provider-type-variant-ubzhqm.js";
import {
  verifiedAccessSseSpecificationRequestSchema,
  type VerifiedAccessSseSpecificationRequest,
} from "./verified-access-sse-specification-request.js";

export type ActionCreateVerifiedAccessTrustProviderRequest = {
  /** @default "CreateVerifiedAccessTrustProvider" */
  action?: "CreateVerifiedAccessTrustProvider";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The type of trust provider. */
  trustProviderType: TrustProviderTypeVariantRzojql;
  /**
   * The type of user-based trust provider. This parameter is required when the provider type is
   * user.
   */
  userTrustProviderType?: UserTrustProviderTypeVariantUbzhqm;
  /**
   * The type of device-based trust provider. This parameter is required when the provider type is
   * device.
   */
  deviceTrustProviderType?: DeviceTrustProviderTypeVariantQbnwoa;
  oidcOptions?: CreateVerifiedAccessTrustProviderOidcOptions;
  deviceOptions?: CreateVerifiedAccessTrustProviderDeviceOptions;
  /** The identifier to be used when working with policy rules. */
  policyReferenceName: string;
  /** A description for the Verified Access trust provider. */
  description?: string;
  /** The tags to assign to the Verified Access trust provider. */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  sseSpecification?: VerifiedAccessSseSpecificationRequest;
  nativeApplicationOidcOptions?: CreateVerifiedAccessNativeApplicationOidcOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVerifiedAccessTrustProviderRequestSchema: Schema<ActionCreateVerifiedAccessTrustProviderRequest> =
  s.object<ActionCreateVerifiedAccessTrustProviderRequest>(
    {
      action: s.defaulted(
        s.literal("CreateVerifiedAccessTrustProvider"),
        "CreateVerifiedAccessTrustProvider",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      trustProviderType: trustProviderTypeVariantRzojqlSchema,
      userTrustProviderType: s.optional(s.lazy(() => userTrustProviderTypeVariantUbzhqmSchema)),
      deviceTrustProviderType: s.optional(s.lazy(() => deviceTrustProviderTypeVariantQbnwoaSchema)),
      oidcOptions: s.optional(s.lazy(() => createVerifiedAccessTrustProviderOidcOptionsSchema)),
      deviceOptions: s.optional(s.lazy(() => createVerifiedAccessTrustProviderDeviceOptionsSchema)),
      policyReferenceName: s.string(),
      description: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationRequestSchema)),
      nativeApplicationOidcOptions: s.optional(
        s.lazy(() => createVerifiedAccessNativeApplicationOidcOptionsSchema),
      ),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustProviderType: "TrustProviderType",
        userTrustProviderType: "UserTrustProviderType",
        deviceTrustProviderType: "DeviceTrustProviderType",
        oidcOptions: "OidcOptions",
        deviceOptions: "DeviceOptions",
        policyReferenceName: "PolicyReferenceName",
        description: "Description",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        sseSpecification: "SseSpecification",
        nativeApplicationOidcOptions: "NativeApplicationOidcOptions",
      },
    },
    { additionalProperties: s.json() },
  );
