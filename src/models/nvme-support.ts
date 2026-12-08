import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether non-volatile memory express (NVMe) is supported. */
export const NvmeSupport = {
  Unsupported: "unsupported",
  Supported: "supported",
  Required: "required",
} as const;
export type NvmeSupport = (typeof NvmeSupport)[keyof typeof NvmeSupport] | (string & {});

export const nvmeSupportSchema: EnumSchema<NvmeSupport> = s.enumOf<NvmeSupport>(NvmeSupport);
