import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientRouteEnforcementOptions = {
  /**
   * Enable or disable Client Route Enforcement. The state can either be true (enabled) or false
   * (disabled). The default is false. Valid values: true | false Default value: false
   */
  enforced?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientRouteEnforcementOptionsSchema: Schema<ClientRouteEnforcementOptions> =
  s.object<ClientRouteEnforcementOptions>(
    {
      enforced: s.optional(s.boolean()),
      _keysMap: {
        enforced: "Enforced",
      },
    },
    { additionalProperties: s.json() },
  );
