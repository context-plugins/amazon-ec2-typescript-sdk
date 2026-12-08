import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientLoginBannerResponseOptions = {
  /** Current state of text banner feature. Valid values: true | false */
  enabled?: boolean;
  /**
   * Customizable text that will be displayed in a banner on Amazon Web Services provided clients
   * when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.
   */
  bannerText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientLoginBannerResponseOptionsSchema: Schema<ClientLoginBannerResponseOptions> =
  s.object<ClientLoginBannerResponseOptions>(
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
