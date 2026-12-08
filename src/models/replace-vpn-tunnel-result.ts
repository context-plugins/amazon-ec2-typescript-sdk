import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplaceVpnTunnelResult = {
  /** Confirmation of replace tunnel operation. */
  return?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceVpnTunnelResultSchema: Schema<ReplaceVpnTunnelResult> = s.object<ReplaceVpnTunnelResult>(
  {
    return: s.optional(s.boolean()),
    _keysMap: {
      return: "Return",
    },
  },
  { additionalProperties: s.json() },
);
