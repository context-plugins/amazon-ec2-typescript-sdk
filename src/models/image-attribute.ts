import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { blockDeviceMappingSchema, type BlockDeviceMapping } from "./block-device-mapping.js";
import { launchPermissionSchema, type LaunchPermission } from "./launch-permission.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";

export type ImageAttribute = {
  description?: AttributeValue;
  kernelId?: AttributeValue;
  ramdiskId?: AttributeValue;
  sriovNetSupport?: AttributeValue;
  bootMode?: AttributeValue;
  tpmSupport?: AttributeValue;
  uefiData?: AttributeValue;
  lastLaunchedTime?: AttributeValue;
  imdsSupport?: AttributeValue;
  deregistrationProtection?: AttributeValue;
  /** The ID of the AMI. */
  imageId?: string;
  /** The launch permissions. */
  launchPermissions?: LaunchPermission[];
  /** The product codes. */
  productCodes?: ProductCode[];
  /** The block device mapping entries. */
  blockDeviceMappings?: BlockDeviceMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageAttributeSchema: Schema<ImageAttribute> = s.object<ImageAttribute>(
  {
    description: s.optional(s.lazy(() => attributeValueSchema)),
    kernelId: s.optional(s.lazy(() => attributeValueSchema)),
    ramdiskId: s.optional(s.lazy(() => attributeValueSchema)),
    sriovNetSupport: s.optional(s.lazy(() => attributeValueSchema)),
    bootMode: s.optional(s.lazy(() => attributeValueSchema)),
    tpmSupport: s.optional(s.lazy(() => attributeValueSchema)),
    uefiData: s.optional(s.lazy(() => attributeValueSchema)),
    lastLaunchedTime: s.optional(s.lazy(() => attributeValueSchema)),
    imdsSupport: s.optional(s.lazy(() => attributeValueSchema)),
    deregistrationProtection: s.optional(s.lazy(() => attributeValueSchema)),
    imageId: s.optional(s.string()),
    launchPermissions: s.optional(s.array(s.lazy(() => launchPermissionSchema))),
    productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
    blockDeviceMappings: s.optional(s.array(s.lazy(() => blockDeviceMappingSchema))),
    _keysMap: {
      description: "Description",
      kernelId: "KernelId",
      ramdiskId: "RamdiskId",
      sriovNetSupport: "SriovNetSupport",
      bootMode: "BootMode",
      tpmSupport: "TpmSupport",
      uefiData: "UefiData",
      lastLaunchedTime: "LastLaunchedTime",
      imdsSupport: "ImdsSupport",
      deregistrationProtection: "DeregistrationProtection",
      imageId: "ImageId",
      launchPermissions: "LaunchPermissions",
      productCodes: "ProductCodes",
      blockDeviceMappings: "BlockDeviceMappings",
    },
  },
  { additionalProperties: s.json() },
);
