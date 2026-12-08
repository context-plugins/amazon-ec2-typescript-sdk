import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The affinity setting for the instance. For more information, see Host affinity in the Amazon EC2
 * User Guide.
 */
export const Affinity = {
  Default: "default",
  Host: "host",
} as const;
export type Affinity = (typeof Affinity)[keyof typeof Affinity] | (string & {});

export const affinitySchema: EnumSchema<Affinity> = s.enumOf<Affinity>(Affinity);
