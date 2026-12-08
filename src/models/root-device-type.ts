import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of root device used by the AMI. The AMI can use an Amazon EBS volume or an instance
 * store volume.
 */
export const RootDeviceType = {
  Ebs: "ebs",
  InstanceStore: "instance-store",
} as const;
export type RootDeviceType = (typeof RootDeviceType)[keyof typeof RootDeviceType] | (string & {});

export const rootDeviceTypeSchema: EnumSchema<RootDeviceType> = s.enumOf<RootDeviceType>(RootDeviceType);
