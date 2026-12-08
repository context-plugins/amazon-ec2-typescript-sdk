import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLogOptionsSpecificationSchema,
  type CloudWatchLogOptionsSpecification,
} from "./cloud-watch-log-options-specification.js";

export type VpnTunnelLogOptionsSpecification = {
  cloudWatchLogOptions?: CloudWatchLogOptionsSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnTunnelLogOptionsSpecificationSchema: Schema<VpnTunnelLogOptionsSpecification> =
  s.object<VpnTunnelLogOptionsSpecification>(
    {
      cloudWatchLogOptions: s.optional(s.lazy(() => cloudWatchLogOptionsSpecificationSchema)),
      _keysMap: {
        cloudWatchLogOptions: "CloudWatchLogOptions",
      },
    },
    { additionalProperties: s.json() },
  );
