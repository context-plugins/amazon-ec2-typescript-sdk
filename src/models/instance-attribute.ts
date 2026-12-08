import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { enclaveOptionsSchema, type EnclaveOptions } from "./enclave-options.js";
import { groupIdentifierSchema, type GroupIdentifier } from "./group-identifier.js";
import {
  instanceBlockDeviceMappingSchema,
  type InstanceBlockDeviceMapping,
} from "./instance-block-device-mapping.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";

export type InstanceAttribute = {
  /** The block device mapping of the instance. */
  blockDeviceMappings?: InstanceBlockDeviceMapping[];
  disableApiTermination?: AttributeBooleanValue;
  enaSupport?: AttributeBooleanValue;
  enclaveOptions?: EnclaveOptions;
  ebsOptimized?: AttributeBooleanValue;
  /** The ID of the instance. */
  instanceId?: string;
  instanceInitiatedShutdownBehavior?: AttributeValue;
  instanceType?: AttributeValue;
  kernelId?: AttributeValue;
  /** The product codes. */
  productCodes?: ProductCode[];
  ramdiskId?: AttributeValue;
  rootDeviceName?: AttributeValue;
  sourceDestCheck?: AttributeBooleanValue;
  sriovNetSupport?: AttributeValue;
  userData?: AttributeValue;
  disableApiStop?: AttributeBooleanValue;
  /** The security groups associated with the instance. */
  groups?: GroupIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceAttributeSchema: Schema<InstanceAttribute> = s.object<InstanceAttribute>(
  {
    blockDeviceMappings: s.optional(s.array(s.lazy(() => instanceBlockDeviceMappingSchema))),
    disableApiTermination: s.optional(s.lazy(() => attributeBooleanValueSchema)),
    enaSupport: s.optional(s.lazy(() => attributeBooleanValueSchema)),
    enclaveOptions: s.optional(s.lazy(() => enclaveOptionsSchema)),
    ebsOptimized: s.optional(s.lazy(() => attributeBooleanValueSchema)),
    instanceId: s.optional(s.string()),
    instanceInitiatedShutdownBehavior: s.optional(s.lazy(() => attributeValueSchema)),
    instanceType: s.optional(s.lazy(() => attributeValueSchema)),
    kernelId: s.optional(s.lazy(() => attributeValueSchema)),
    productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
    ramdiskId: s.optional(s.lazy(() => attributeValueSchema)),
    rootDeviceName: s.optional(s.lazy(() => attributeValueSchema)),
    sourceDestCheck: s.optional(s.lazy(() => attributeBooleanValueSchema)),
    sriovNetSupport: s.optional(s.lazy(() => attributeValueSchema)),
    userData: s.optional(s.lazy(() => attributeValueSchema)),
    disableApiStop: s.optional(s.lazy(() => attributeBooleanValueSchema)),
    groups: s.optional(s.array(s.lazy(() => groupIdentifierSchema))),
    _keysMap: {
      blockDeviceMappings: "BlockDeviceMappings",
      disableApiTermination: "DisableApiTermination",
      enaSupport: "EnaSupport",
      enclaveOptions: "EnclaveOptions",
      ebsOptimized: "EbsOptimized",
      instanceId: "InstanceId",
      instanceInitiatedShutdownBehavior: "InstanceInitiatedShutdownBehavior",
      instanceType: "InstanceType",
      kernelId: "KernelId",
      productCodes: "ProductCodes",
      ramdiskId: "RamdiskId",
      rootDeviceName: "RootDeviceName",
      sourceDestCheck: "SourceDestCheck",
      sriovNetSupport: "SriovNetSupport",
      userData: "UserData",
      disableApiStop: "DisableApiStop",
      groups: "Groups",
    },
  },
  { additionalProperties: s.json() },
);
