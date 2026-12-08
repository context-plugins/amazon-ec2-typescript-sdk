import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceOptions = {
  /** The ID of the tenant application with the device-identity provider. */
  tenantId?: string;
  /**
   * The URL Amazon Web Services Verified Access will use to verify the authenticity of the device
   * tokens.
   */
  publicSigningKeyUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceOptionsSchema: Schema<DeviceOptions> = s.object<DeviceOptions>(
  {
    tenantId: s.optional(s.string()),
    publicSigningKeyUrl: s.optional(s.string()),
    _keysMap: {
      tenantId: "TenantId",
      publicSigningKeyUrl: "PublicSigningKeyUrl",
    },
  },
  { additionalProperties: s.json() },
);
