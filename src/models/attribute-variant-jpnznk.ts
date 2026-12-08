import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the attribute to modify. When changing the instance type: If the original instance
 * type is configured for configurable bandwidth, and the desired instance type doesn't support
 * configurable bandwidth, first set the existing bandwidth configuration to default using the
 * ModifyInstanceNetworkPerformanceOptions operation. You can modify the following attributes only:
 * disableApiTermination | instanceType | kernel | ramdisk | instanceInitiatedShutdownBehavior |
 * blockDeviceMapping | userData | sourceDestCheck | groupSet | ebsOptimized | sriovNetSupport |
 * enaSupport | nvmeSupport | disableA
 */
export const AttributeVariantJpnznk = {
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
export type AttributeVariantJpnznk =
  | (typeof AttributeVariantJpnznk)[keyof typeof AttributeVariantJpnznk]
  | (string & {});

export const attributeVariantJpnznkSchema: EnumSchema<AttributeVariantJpnznk> =
  s.enumOf<AttributeVariantJpnznk>(AttributeVariantJpnznk);
