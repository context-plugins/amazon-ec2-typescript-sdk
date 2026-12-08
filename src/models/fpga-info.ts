import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fpgaDeviceInfoSchema, type FpgaDeviceInfo } from "./fpga-device-info.js";

export type FpgaInfo = {
  /** Describes the FPGAs for the instance type. */
  fpgas?: FpgaDeviceInfo[];
  /** The total memory of all FPGA accelerators for the instance type. */
  totalFpgaMemoryInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fpgaInfoSchema: Schema<FpgaInfo> = s.object<FpgaInfo>(
  {
    fpgas: s.optional(s.array(s.lazy(() => fpgaDeviceInfoSchema))),
    totalFpgaMemoryInMiB: s.optional(s.int()),
    _keysMap: {
      fpgas: "Fpgas",
      totalFpgaMemoryInMiB: "TotalFpgaMemoryInMiB",
    },
  },
  { additionalProperties: s.json() },
);
