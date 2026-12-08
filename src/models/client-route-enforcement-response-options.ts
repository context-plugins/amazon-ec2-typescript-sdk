import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientRouteEnforcementResponseOptions = {
  /**
   * Status of the client route enforcement feature, indicating whether Client Route Enforcement is
   * true (enabled) or false (disabled). Valid values: true | false Default value: false
   */
  enforced?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientRouteEnforcementResponseOptionsSchema: Schema<ClientRouteEnforcementResponseOptions> =
  s.object<ClientRouteEnforcementResponseOptions>(
    {
      enforced: s.optional(s.boolean()),
      _keysMap: {
        enforced: "Enforced",
      },
    },
    { additionalProperties: s.json() },
  );
