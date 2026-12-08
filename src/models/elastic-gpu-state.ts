import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Elastic Graphics accelerator. */
export const ElasticGpuState = {
  Attached: "ATTACHED",
} as const;
export type ElasticGpuState = (typeof ElasticGpuState)[keyof typeof ElasticGpuState] | (string & {});

export const elasticGpuStateSchema: EnumSchema<ElasticGpuState> = s.enumOf<ElasticGpuState>(ElasticGpuState);
