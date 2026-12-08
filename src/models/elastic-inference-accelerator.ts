import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElasticInferenceAccelerator = {
  /**
   * The type of elastic inference accelerator. The possible values are eia1.medium, eia1.large,
   * eia1.xlarge, eia2.medium, eia2.large, and eia2.xlarge.
   */
  type: string;
  /** The number of elastic inference accelerators to attach to the instance. Default: 1 */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticInferenceAcceleratorSchema: Schema<ElasticInferenceAccelerator> =
  s.object<ElasticInferenceAccelerator>(
    {
      type: s.string(),
      count: s.optional(s.int()),
      _keysMap: {
        type: "Type",
        count: "Count",
      },
    },
    { additionalProperties: s.json() },
  );
