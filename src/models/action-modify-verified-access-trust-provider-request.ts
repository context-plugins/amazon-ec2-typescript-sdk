import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyVerifiedAccessNativeApplicationOidcOptionsSchema,
  type ModifyVerifiedAccessNativeApplicationOidcOptions,
} from "./modify-verified-access-native-application-oidc-options.js";
import {
  modifyVerifiedAccessTrustProviderDeviceOptionsSchema,
  type ModifyVerifiedAccessTrustProviderDeviceOptions,
} from "./modify-verified-access-trust-provider-device-options.js";
import {
  modifyVerifiedAccessTrustProviderOidcOptionsSchema,
  type ModifyVerifiedAccessTrustProviderOidcOptions,
} from "./modify-verified-access-trust-provider-oidc-options.js";
import {
  verifiedAccessSseSpecificationRequestSchema,
  type VerifiedAccessSseSpecificationRequest,
} from "./verified-access-sse-specification-request.js";

export type ActionModifyVerifiedAccessTrustProviderRequest = {
  /** @default "ModifyVerifiedAccessTrustProvider" */
  action?: "ModifyVerifiedAccessTrustProvider";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access trust provider. */
  verifiedAccessTrustProviderId: string;
  oidcOptions?: ModifyVerifiedAccessTrustProviderOidcOptions;
  deviceOptions?: ModifyVerifiedAccessTrustProviderDeviceOptions;
  /** A description for the Verified Access trust provider. */
  description?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  sseSpecification?: VerifiedAccessSseSpecificationRequest;
  nativeApplicationOidcOptions?: ModifyVerifiedAccessNativeApplicationOidcOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVerifiedAccessTrustProviderRequestSchema: Schema<ActionModifyVerifiedAccessTrustProviderRequest> =
  s.object<ActionModifyVerifiedAccessTrustProviderRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyVerifiedAccessTrustProvider"),
        "ModifyVerifiedAccessTrustProvider",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessTrustProviderId: s.string(),
      oidcOptions: s.optional(s.lazy(() => modifyVerifiedAccessTrustProviderOidcOptionsSchema)),
      deviceOptions: s.optional(s.lazy(() => modifyVerifiedAccessTrustProviderDeviceOptionsSchema)),
      description: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationRequestSchema)),
      nativeApplicationOidcOptions: s.optional(
        s.lazy(() => modifyVerifiedAccessNativeApplicationOidcOptionsSchema),
      ),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessTrustProviderId: "VerifiedAccessTrustProviderId",
        oidcOptions: "OidcOptions",
        deviceOptions: "DeviceOptions",
        description: "Description",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        sseSpecification: "SseSpecification",
        nativeApplicationOidcOptions: "NativeApplicationOidcOptions",
      },
    },
    { additionalProperties: s.json() },
  );
