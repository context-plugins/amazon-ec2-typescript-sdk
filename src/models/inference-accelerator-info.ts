import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inferenceDeviceInfoSchema, type InferenceDeviceInfo } from "./inference-device-info.js";

export type InferenceAcceleratorInfo = {
  /** Describes the Inference accelerators for the instance type. */
  accelerators?: InferenceDeviceInfo[];
  /** The total size of the memory for the inference accelerators for the instance type, in MiB. */
  totalInferenceMemoryInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceAcceleratorInfoSchema: Schema<InferenceAcceleratorInfo> =
  s.object<InferenceAcceleratorInfo>(
    {
      accelerators: s.optional(s.array(s.lazy(() => inferenceDeviceInfoSchema))),
      totalInferenceMemoryInMiB: s.optional(s.int()),
      _keysMap: {
        accelerators: "Accelerators",
        totalInferenceMemoryInMiB: "TotalInferenceMemoryInMiB",
      },
    },
    { additionalProperties: s.json() },
  );
