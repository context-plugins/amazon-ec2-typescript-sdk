import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessInstanceOpenVpnClientConfigurationRouteSchema,
  type VerifiedAccessInstanceOpenVpnClientConfigurationRoute,
} from "./verified-access-instance-open-vpn-client-configuration-route.js";

export type VerifiedAccessInstanceOpenVpnClientConfiguration = {
  /** The base64-encoded Open VPN client configuration. */
  config?: string;
  /** The routes. */
  routes?: VerifiedAccessInstanceOpenVpnClientConfigurationRoute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessInstanceOpenVpnClientConfigurationSchema: Schema<VerifiedAccessInstanceOpenVpnClientConfiguration> =
  s.object<VerifiedAccessInstanceOpenVpnClientConfiguration>(
    {
      config: s.optional(s.string()),
      routes: s.optional(s.array(s.lazy(() => verifiedAccessInstanceOpenVpnClientConfigurationRouteSchema))),
      _keysMap: {
        config: "Config",
        routes: "Routes",
      },
    },
    { additionalProperties: s.json() },
  );
