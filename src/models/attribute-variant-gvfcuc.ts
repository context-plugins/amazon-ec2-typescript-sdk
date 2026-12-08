import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The attribute to reset. You can only reset the following attributes: kernel | ramdisk |
 * sourceDestCheck.
 */
export const AttributeVariantGvfcuc = {
  InstanceType: "instanceType",
  Kernel: "kernel",
  Ramdisk: "ramdisk",
  UserData: "userData",
  DisableApiTermination: "disableApiTermination",
  InstanceInitiatedShutdownBehavior: "instanceInitiatedShutdownBehavior",
  RootDeviceName: "rootDeviceName",
  BlockDeviceMapping: "blockDeviceMapping",
  ProductCodes: "productCodes",
  SourceDestCheck: "sourceDestCheck",
  GroupSet: "groupSet",
  EbsOptimized: "ebsOptimized",
  SriovNetSupport: "sriovNetSupport",
  EnaSupport: "enaSupport",
  EnclaveOptions: "enclaveOptions",
  DisableApiStop: "disableApiStop",
} as const;
export type AttributeVariantGvfcuc =
  | (typeof AttributeVariantGvfcuc)[keyof typeof AttributeVariantGvfcuc]
  | (string & {});

export const attributeVariantGvfcucSchema: EnumSchema<AttributeVariantGvfcuc> =
  s.enumOf<AttributeVariantGvfcuc>(AttributeVariantGvfcuc);
