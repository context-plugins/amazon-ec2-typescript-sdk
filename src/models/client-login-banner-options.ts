import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientLoginBannerOptions = {
  /**
   * Enable or disable a customizable text banner that will be displayed on Amazon Web Services
   * provided clients when a VPN session is established. Valid values: true | false Default value:
   * false
   */
  enabled?: boolean;
  /**
   * Customizable text that will be displayed in a banner on Amazon Web Services provided clients
   * when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.
   */
  bannerText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientLoginBannerOptionsSchema: Schema<ClientLoginBannerOptions> =
  s.object<ClientLoginBannerOptions>(
    {
      enabled: s.optional(s.boolean()),
      bannerText: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        bannerText: "BannerText",
      },
    },
    { additionalProperties: s.json() },
  );
