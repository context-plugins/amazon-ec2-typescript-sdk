import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedRootDeviceType = {
  Ebs: "ebs",
  InstanceStore: "instance-store",
} as const;
export type SupportedRootDeviceType =
  | (typeof SupportedRootDeviceType)[keyof typeof SupportedRootDeviceType]
  | (string & {});

export const supportedRootDeviceTypeSchema: EnumSchema<SupportedRootDeviceType> =
  s.enumOf<SupportedRootDeviceType>(SupportedRootDeviceType);
