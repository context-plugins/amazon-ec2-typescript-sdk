import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudWatchLogOptionsSchema, type CloudWatchLogOptions } from "./cloud-watch-log-options.js";

export type VpnTunnelLogOptions = {
  cloudWatchLogOptions?: CloudWatchLogOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnTunnelLogOptionsSchema: Schema<VpnTunnelLogOptions> = s.object<VpnTunnelLogOptions>(
  {
    cloudWatchLogOptions: s.optional(s.lazy(() => cloudWatchLogOptionsSchema)),
    _keysMap: {
      cloudWatchLogOptions: "CloudWatchLogOptions",
    },
  },
  { additionalProperties: s.json() },
);
