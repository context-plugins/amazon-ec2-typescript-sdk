import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method used for volume initialization. Possible values include: default - Volume initialized
 * using the default volume initialization rate or fast snapshot restore. provisioned-rate - Volume
 * initialized using an Amazon EBS Provisioned Rate for Volume Initialization. volume-copy - Volume
 * copy initialized at the rate for volume copies.
 */
export const InitializationType = {
  Default: "default",
  ProvisionedRate: "provisioned-rate",
  VolumeCopy: "volume-copy",
} as const;
export type InitializationType = (typeof InitializationType)[keyof typeof InitializationType] | (string & {});

export const initializationTypeSchema: EnumSchema<InitializationType> =
  s.enumOf<InitializationType>(InitializationType);
