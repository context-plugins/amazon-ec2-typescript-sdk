import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifiedAccessInstanceOpenVpnClientConfigurationRoute = {
  /** The CIDR block. */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessInstanceOpenVpnClientConfigurationRouteSchema: Schema<VerifiedAccessInstanceOpenVpnClientConfigurationRoute> =
  s.object<VerifiedAccessInstanceOpenVpnClientConfigurationRoute>(
    {
      cidr: s.optional(s.string()),
      _keysMap: {
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
