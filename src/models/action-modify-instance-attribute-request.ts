import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { attributeVariantJpnznkSchema, type AttributeVariantJpnznk } from "./attribute-variant-jpnznk.js";
import { enclaveOptionsRequestSchema, type EnclaveOptionsRequest } from "./enclave-options-request.js";
import {
  instanceBlockDeviceMappingSpecificationSchema,
  type InstanceBlockDeviceMappingSpecification,
} from "./instance-block-device-mapping-specification.js";
import {
  secureBlobAttributeValueSchema,
  type SecureBlobAttributeValue,
} from "./secure-blob-attribute-value.js";

export type ActionModifyInstanceAttributeRequest = {
  /** @default "ModifyInstanceAttribute" */
  action?: "ModifyInstanceAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  sourceDestCheck?: AttributeBooleanValue;
  enclaveOptions?: EnclaveOptionsRequest;
  disableApiStop?: AttributeBooleanValue;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the instance. */
  instanceId: string;
  /**
   * The name of the attribute to modify. When changing the instance type: If the original instance
   * type is configured for configurable bandwidth, and the desired instance type doesn't support
   * configurable bandwidth, first set the existing bandwidth configuration to default using the
   * ModifyInstanceNetworkPerformanceOptions operation. You can modify the following attributes
   * only: disableApiTermination | instanceType | kernel | ramdisk |
   * instanceInitiatedShutdownBehavior | blockDeviceMapping | userData | sourceDestCheck | groupSet
   * | ebsOptimized | sriovNetSupport | enaSupport | nvmeSupport | disableA
   */
  attribute?: AttributeVariantJpnznk;
  /**
   * A new value for the attribute. Use only with the kernel, ramdisk, userData,
   * disableApiTermination, or instanceInitiatedShutdownBehavior attribute.
   */
  value?: string;
  /**
   * Modifies the DeleteOnTermination attribute for volumes that are currently attached. The volume
   * must be owned by the caller. If no value is specified for DeleteOnTermination, the default is
   * true and the volume is deleted when the instance is terminated. You can't modify the
   * DeleteOnTermination attribute for volumes that are attached to Amazon Web Services-managed
   * resources. To add instance store volumes to an Amazon EBS-backed instance, you must add them
   * when you launch the instance. For more information, see Update the block device mapping when
   * launching an instance in the Amazon EC2 User Guid
   */
  blockDeviceMappings?: InstanceBlockDeviceMappingSpecification[];
  disableApiTermination?: AttributeBooleanValue;
  instanceType?: AttributeValue;
  kernel?: AttributeValue;
  ramdisk?: AttributeValue;
  userData?: SecureBlobAttributeValue;
  instanceInitiatedShutdownBehavior?: AttributeValue;
  /**
   * Replaces the security groups of the instance with the specified security groups. You must
   * specify the ID of at least one security group, even if it's just the default security group for
   * the VPC.
   */
  groups?: string[];
  ebsOptimized?: AttributeBooleanValue;
  sriovNetSupport?: AttributeValue;
  enaSupport?: AttributeBooleanValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceAttributeRequestSchema: Schema<ActionModifyInstanceAttributeRequest> =
  s.object<ActionModifyInstanceAttributeRequest>(
    {
      action: s.defaulted(s.literal("ModifyInstanceAttribute"), "ModifyInstanceAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      sourceDestCheck: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      enclaveOptions: s.optional(s.lazy(() => enclaveOptionsRequestSchema)),
      disableApiStop: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      attribute: s.optional(s.lazy(() => attributeVariantJpnznkSchema)),
      value: s.optional(s.string()),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => instanceBlockDeviceMappingSpecificationSchema))),
      disableApiTermination: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      instanceType: s.optional(s.lazy(() => attributeValueSchema)),
      kernel: s.optional(s.lazy(() => attributeValueSchema)),
      ramdisk: s.optional(s.lazy(() => attributeValueSchema)),
      userData: s.optional(s.lazy(() => secureBlobAttributeValueSchema)),
      instanceInitiatedShutdownBehavior: s.optional(s.lazy(() => attributeValueSchema)),
      groups: s.optional(s.array(s.string())),
      ebsOptimized: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      sriovNetSupport: s.optional(s.lazy(() => attributeValueSchema)),
      enaSupport: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceDestCheck: "SourceDestCheck",
        enclaveOptions: "EnclaveOptions",
        disableApiStop: "DisableApiStop",
        dryRun: "DryRun",
        instanceId: "InstanceId",
        attribute: "Attribute",
        value: "Value",
        blockDeviceMappings: "BlockDeviceMappings",
        disableApiTermination: "DisableApiTermination",
        instanceType: "InstanceType",
        kernel: "Kernel",
        ramdisk: "Ramdisk",
        userData: "UserData",
        instanceInitiatedShutdownBehavior: "InstanceInitiatedShutdownBehavior",
        groups: "Groups",
        ebsOptimized: "EbsOptimized",
        sriovNetSupport: "SriovNetSupport",
        enaSupport: "EnaSupport",
      },
    },
    { additionalProperties: s.json() },
  );
