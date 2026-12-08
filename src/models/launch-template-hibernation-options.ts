import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateHibernationOptions = {
  /**
   * If this parameter is set to true, the instance is enabled for hibernation; otherwise, it is not
   * enabled for hibernation.
   */
  configured?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateHibernationOptionsSchema: Schema<LaunchTemplateHibernationOptions> =
  s.object<LaunchTemplateHibernationOptions>(
    {
      configured: s.optional(s.boolean()),
      _keysMap: {
        configured: "Configured",
      },
    },
    { additionalProperties: s.json() },
  );
