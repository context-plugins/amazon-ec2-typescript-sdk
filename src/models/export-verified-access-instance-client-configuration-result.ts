import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceTrustProviderSchema, type DeviceTrustProvider } from "./device-trust-provider.js";
import {
  verifiedAccessInstanceOpenVpnClientConfigurationSchema,
  type VerifiedAccessInstanceOpenVpnClientConfiguration,
} from "./verified-access-instance-open-vpn-client-configuration.js";
import {
  verifiedAccessInstanceUserTrustProviderClientConfigurationSchema,
  type VerifiedAccessInstanceUserTrustProviderClientConfiguration,
} from "./verified-access-instance-user-trust-provider-client-configuration.js";

export type ExportVerifiedAccessInstanceClientConfigurationResult = {
  /** The version. */
  version?: string;
  /** The ID of the Verified Access instance. */
  verifiedAccessInstanceId?: string;
  /** The Region. */
  region?: string;
  /** The device trust providers. */
  deviceTrustProviders?: DeviceTrustProvider[];
  userTrustProvider?: VerifiedAccessInstanceUserTrustProviderClientConfiguration;
  /** The Open VPN configuration. */
  openVpnConfigurations?: VerifiedAccessInstanceOpenVpnClientConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportVerifiedAccessInstanceClientConfigurationResultSchema: Schema<ExportVerifiedAccessInstanceClientConfigurationResult> =
  s.object<ExportVerifiedAccessInstanceClientConfigurationResult>(
    {
      version: s.optional(s.string()),
      verifiedAccessInstanceId: s.optional(s.string()),
      region: s.optional(s.string()),
      deviceTrustProviders: s.optional(s.array(s.lazy(() => deviceTrustProviderSchema))),
      userTrustProvider: s.optional(
        s.lazy(() => verifiedAccessInstanceUserTrustProviderClientConfigurationSchema),
      ),
      openVpnConfigurations: s.optional(
        s.array(s.lazy(() => verifiedAccessInstanceOpenVpnClientConfigurationSchema)),
      ),
      _keysMap: {
        version: "Version",
        verifiedAccessInstanceId: "VerifiedAccessInstanceId",
        region: "Region",
        deviceTrustProviders: "DeviceTrustProviders",
        userTrustProvider: "UserTrustProvider",
        openVpnConfigurations: "OpenVpnConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
