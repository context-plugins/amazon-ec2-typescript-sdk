import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HibernationOptions = {
  /**
   * If true, your instance is enabled for hibernation; otherwise, it is not enabled for
   * hibernation.
   */
  configured?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hibernationOptionsSchema: Schema<HibernationOptions> = s.object<HibernationOptions>(
  {
    configured: s.optional(s.boolean()),
    _keysMap: {
      configured: "Configured",
    },
  },
  { additionalProperties: s.json() },
);
