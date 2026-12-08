import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HibernationOptionsRequest = {
  /**
   * Set to true to enable your instance for hibernation. For Spot Instances, if you set Configured
   * to true, either omit the InstanceInterruptionBehavior parameter (for SpotMarketOptions ), or
   * set it to hibernate. When Configured is true: If you omit InstanceInterruptionBehavior, it
   * defaults to hibernate. If you set InstanceInterruptionBehavior to a value other than hibernate,
   * you'll get an error. Default: false
   */
  configured?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hibernationOptionsRequestSchema: Schema<HibernationOptionsRequest> =
  s.object<HibernationOptionsRequest>(
    {
      configured: s.optional(s.boolean()),
      _keysMap: {
        configured: "Configured",
      },
    },
    { additionalProperties: s.json() },
  );
