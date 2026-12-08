import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The AMI attribute. Note: The blockDeviceMapping attribute is deprecated. Using this attribute
 * returns the Client.AuthFailure error. To get information about the block device mappings for an
 * AMI, describe the image instead.
 */
export const AttributeAmazonElasticComputeCloudImageAttributeApi = {
  Description: "description",
  Kernel: "kernel",
  Ramdisk: "ramdisk",
  LaunchPermission: "launchPermission",
  ProductCodes: "productCodes",
  BlockDeviceMapping: "blockDeviceMapping",
  SriovNetSupport: "sriovNetSupport",
  BootMode: "bootMode",
  TpmSupport: "tpmSupport",
  UefiData: "uefiData",
  LastLaunchedTime: "lastLaunchedTime",
  ImdsSupport: "imdsSupport",
  DeregistrationProtection: "deregistrationProtection",
} as const;
export type AttributeAmazonElasticComputeCloudImageAttributeApi =
  | (typeof AttributeAmazonElasticComputeCloudImageAttributeApi)[keyof typeof AttributeAmazonElasticComputeCloudImageAttributeApi]
  | (string & {});

export const attributeAmazonElasticComputeCloudImageAttributeApiSchema: EnumSchema<AttributeAmazonElasticComputeCloudImageAttributeApi> =
  s.enumOf<AttributeAmazonElasticComputeCloudImageAttributeApi>(
    AttributeAmazonElasticComputeCloudImageAttributeApi,
  );
