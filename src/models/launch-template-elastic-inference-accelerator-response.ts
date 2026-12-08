import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateElasticInferenceAcceleratorResponse = {
  /**
   * The type of elastic inference accelerator. The possible values are eia1.medium, eia1.large, and
   * eia1.xlarge.
   */
  type?: string;
  /** The number of elastic inference accelerators to attach to the instance. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateElasticInferenceAcceleratorResponseSchema: Schema<LaunchTemplateElasticInferenceAcceleratorResponse> =
  s.object<LaunchTemplateElasticInferenceAcceleratorResponse>(
    {
      type: s.optional(s.string()),
      count: s.optional(s.int()),
      _keysMap: {
        type: "Type",
        count: "Count",
      },
    },
    { additionalProperties: s.json() },
  );
