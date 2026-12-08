import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The instance attribute. Note that the enaSupport attribute is not supported. */
export const AttributeAmazonElasticComputeCloudInstanceAttributeApi = {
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
export type AttributeAmazonElasticComputeCloudInstanceAttributeApi =
  | (typeof AttributeAmazonElasticComputeCloudInstanceAttributeApi)[keyof typeof AttributeAmazonElasticComputeCloudInstanceAttributeApi]
  | (string & {});

export const attributeAmazonElasticComputeCloudInstanceAttributeApiSchema: EnumSchema<AttributeAmazonElasticComputeCloudInstanceAttributeApi> =
  s.enumOf<AttributeAmazonElasticComputeCloudInstanceAttributeApi>(
    AttributeAmazonElasticComputeCloudInstanceAttributeApi,
  );
