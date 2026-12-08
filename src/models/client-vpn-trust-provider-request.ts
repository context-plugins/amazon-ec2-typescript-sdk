import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustProviderTypeSchema, type TrustProviderType } from "./trust-provider-type.js";

export type ClientVpnTrustProviderRequest = {
  /**
   * The type of the device trust provider. Possible values include: crowdstrike - CrowdStrike
   * device trust provider. jamf - Jamf device trust provider. jumpcloud - JumpCloud device trust
   * provider.
   */
  trustProviderType?: TrustProviderType;
  /** The tenant ID associated with your device trust provider account. */
  tenantId?: string;
  /**
   * The URL of the public signing key that is used to verify the identity token issued by the
   * device trust provider.
   */
  publicSigningKeyUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnTrustProviderRequestSchema: Schema<ClientVpnTrustProviderRequest> =
  s.object<ClientVpnTrustProviderRequest>(
    {
      trustProviderType: s.optional(s.lazy(() => trustProviderTypeSchema)),
      tenantId: s.optional(s.string()),
      publicSigningKeyUrl: s.optional(s.string()),
      _keysMap: {
        trustProviderType: "TrustProviderType",
        tenantId: "TenantId",
        publicSigningKeyUrl: "PublicSigningKeyUrl",
      },
    },
    { additionalProperties: s.json() },
  );
