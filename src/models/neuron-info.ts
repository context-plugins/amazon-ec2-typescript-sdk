import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { neuronDeviceInfoSchema, type NeuronDeviceInfo } from "./neuron-device-info.js";

export type NeuronInfo = {
  /** Describes the neuron accelerators for the instance type. */
  neuronDevices?: NeuronDeviceInfo[];
  /** The total size of the memory for the neuron accelerators for the instance type, in MiB. */
  totalNeuronDeviceMemoryInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const neuronInfoSchema: Schema<NeuronInfo> = s.object<NeuronInfo>(
  {
    neuronDevices: s.optional(s.array(s.lazy(() => neuronDeviceInfoSchema))),
    totalNeuronDeviceMemoryInMiB: s.optional(s.int()),
    _keysMap: {
      neuronDevices: "NeuronDevices",
      totalNeuronDeviceMemoryInMiB: "TotalNeuronDeviceMemoryInMiB",
    },
  },
  { additionalProperties: s.json() },
);
