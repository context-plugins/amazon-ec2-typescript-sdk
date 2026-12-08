import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyVerifiedAccessTrustProviderDeviceOptions = {
  /**
   * The URL Amazon Web Services Verified Access will use to verify the authenticity of the device
   * tokens.
   */
  publicSigningKeyUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessTrustProviderDeviceOptionsSchema: Schema<ModifyVerifiedAccessTrustProviderDeviceOptions> =
  s.object<ModifyVerifiedAccessTrustProviderDeviceOptions>(
    {
      publicSigningKeyUrl: s.optional(s.string()),
      _keysMap: {
        publicSigningKeyUrl: "PublicSigningKeyUrl",
      },
    },
    { additionalProperties: s.json() },
  );
