import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NeuronDeviceCoreInfo = {
  /** The number of cores available to the neuron accelerator. */
  count?: number;
  /** The version of the neuron accelerator. */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const neuronDeviceCoreInfoSchema: Schema<NeuronDeviceCoreInfo> = s.object<NeuronDeviceCoreInfo>(
  {
    count: s.optional(s.int()),
    version: s.optional(s.int()),
    _keysMap: {
      count: "Count",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
