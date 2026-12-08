import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The health status. */
export const StatusElasticGpuHealth = {
  Ok: "OK",
  Impaired: "IMPAIRED",
} as const;
export type StatusElasticGpuHealth =
  | (typeof StatusElasticGpuHealth)[keyof typeof StatusElasticGpuHealth]
  | (string & {});

export const statusElasticGpuHealthSchema: EnumSchema<StatusElasticGpuHealth> =
  s.enumOf<StatusElasticGpuHealth>(StatusElasticGpuHealth);
