import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateHibernationOptionsRequest = {
  /** If you set this parameter to true, the instance is enabled for hibernation. Default: false */
  configured?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateHibernationOptionsRequestSchema: Schema<LaunchTemplateHibernationOptionsRequest> =
  s.object<LaunchTemplateHibernationOptionsRequest>(
    {
      configured: s.optional(s.boolean()),
      _keysMap: {
        configured: "Configured",
      },
    },
    { additionalProperties: s.json() },
  );
