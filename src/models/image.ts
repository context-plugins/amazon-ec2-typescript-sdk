import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { architectureSchema, type Architecture } from "./architecture.js";
import { blockDeviceMappingSchema, type BlockDeviceMapping } from "./block-device-mapping.js";
import { bootModeSchema, type BootMode } from "./boot-mode.js";
import { hypervisorSchema, type Hypervisor } from "./hypervisor.js";
import { imageTypeSchema, type ImageType } from "./image-type.js";
import { imageWatermarkSchema, type ImageWatermark } from "./image-watermark.js";
import { imdsSupportSchema, type ImdsSupport } from "./imds-support.js";
import {
  instanceTypeSpecificationSchema,
  type InstanceTypeSpecification,
} from "./instance-type-specification.js";
import { platformSchema, type Platform } from "./platform.js";
import { productCodeSchema, type ProductCode } from "./product-code.js";
import { rootDeviceTypeSchema, type RootDeviceType } from "./root-device-type.js";
import { scanResultsSchema, type ScanResults } from "./scan-results.js";
import { stateReasonSchema, type StateReason } from "./state-reason.js";
import { stateSchema, type State } from "./state.js";
import { tagSchema, type Tag } from "./tag.js";
import { tpmSupportSchema, type TpmSupport } from "./tpm-support.js";
import { virtualizationTypeSchema, type VirtualizationType } from "./virtualization-type.js";

export type Image = {
  /**
   * The platform details associated with the billing code of the AMI. For more information, see
   * Understand AMI billing information in the Amazon EC2 User Guide.
   */
  platformDetails?: string;
  /**
   * The operation of the Amazon EC2 instance and the billing code that is associated with the AMI.
   * usageOperation corresponds to the lineitem/Operation column on your Amazon Web Services Cost
   * and Usage Report and in the Amazon Web Services Price List API. You can view these fields on
   * the Instances or AMIs pages in the Amazon EC2 console, or in the responses that are returned by
   * the DescribeImages command in the Amazon EC2 API, or the describe-images command in the CLI.
   */
  usageOperation?: string;
  /** Any block device mapping entries. */
  blockDeviceMappings?: BlockDeviceMapping[];
  /** The description of the AMI that was provided during image creation. */
  description?: string;
  /** Specifies whether enhanced networking with ENA is enabled. */
  enaSupport?: boolean;
  /** The hypervisor type of the image. Only xen is supported. ovm is not supported. */
  hypervisor?: Hypervisor;
  /** The owner alias (amazon | aws-backup-vault | aws-marketplace). */
  imageOwnerAlias?: string;
  /** The name of the AMI that was provided during image creation. */
  name?: string;
  /** The device name of the root device volume (for example, /dev/sda1). */
  rootDeviceName?: string;
  /**
   * The type of root device used by the AMI. The AMI can use an Amazon EBS volume or an instance
   * store volume.
   */
  rootDeviceType?: RootDeviceType;
  /**
   * Specifies whether enhanced networking with the Intel 82599 Virtual Function interface is
   * enabled.
   */
  sriovNetSupport?: string;
  stateReason?: StateReason;
  /** Any tags assigned to the image. */
  tags?: Tag[];
  /** The type of virtualization of the AMI. */
  virtualizationType?: VirtualizationType;
  /**
   * The boot mode of the image. For more information, see Instance launch behavior with Amazon EC2
   * boot modes in the Amazon EC2 User Guide.
   */
  bootMode?: BootMode;
  /**
   * If the image is configured for NitroTPM support, the value is v2.0. For more information, see
   * NitroTPM in the Amazon EC2 User Guide.
   */
  tpmSupport?: TpmSupport;
  /**
   * The date and time to deprecate the AMI, in UTC, in the following format: YYYY-MM-DDTHH:MM:SSZ.
   * If you specified a value for seconds, Amazon EC2 rounds the seconds to the nearest minute.
   */
  deprecationTime?: string;
  /**
   * If v2.0, it indicates that IMDSv2 is specified in the AMI. Instances launched from this AMI
   * will have HttpTokens automatically set to required so that, by default, the instance requires
   * that IMDSv2 is used when requesting instance metadata. In addition, HttpPutResponseHopLimit is
   * set to 2. For more information, see Configure the AMI in the Amazon EC2 User Guide.
   */
  imdsSupport?: ImdsSupport;
  /**
   * The ID of the instance that the AMI was created from if the AMI was created using CreateImage.
   * This field only appears if the AMI was created using CreateImage.
   */
  sourceInstanceId?: string;
  /** Indicates whether deregistration protection is enabled for the AMI. */
  deregistrationProtection?: string;
  /**
   * The date and time, in ISO 8601 date-time format, when the AMI was last used to launch an EC2
   * instance. When the AMI is used to launch an instance, there is a 24-hour delay before that
   * usage is reported. lastLaunchedTime data is available starting April 2017.
   */
  lastLaunchedTime?: string;
  /**
   * If true, the AMI satisfies the criteria for Allowed AMIs and can be discovered and used in the
   * account. If false and Allowed AMIs is set to enabled, the AMI can't be discovered or used in
   * the account. If false and Allowed AMIs is set to audit-mode, the AMI can be discovered and used
   * in the account. For more information, see Control the discovery and use of AMIs in Amazon EC2
   * with Allowed AMIs in Amazon EC2 User Guide.
   */
  imageAllowed?: boolean;
  /** The ID of the source AMI from which the AMI was created. */
  sourceImageId?: string;
  /** The Region of the source AMI. */
  sourceImageRegion?: string;
  /**
   * Indicates whether the image is eligible for Amazon Web Services Free Tier. If true, the AMI is
   * eligible for Free Tier and can be used to launch instances under the Free Tier limits. If
   * false, the AMI is not eligible for Free Tier.
   */
  freeTierEligible?: boolean;
  /**
   * The name of the public Systems Manager parameter that resolves to this AMI, under the
   * aws/service/ namespace.
   */
  publicSsmParameterName?: string;
  /** The watermarks attached to the AMI. */
  imageWatermarks?: ImageWatermark[];
  scanResults?: ScanResults;
  instanceTypeSpecification?: InstanceTypeSpecification;
  /** The ID of the AMI. */
  imageId?: string;
  /** The location of the AMI. */
  imageLocation?: string;
  /**
   * The current state of the AMI. If the state is available, the image is successfully registered
   * and can be used to launch an instance.
   */
  state?: State;
  /** The ID of the Amazon Web Services account that owns the image. */
  ownerId?: string;
  /** The date and time the image was created. */
  creationDate?: string;
  /**
   * Indicates whether the image has public launch permissions. The value is true if this image has
   * public launch permissions or false if it has only implicit and explicit launch permissions.
   */
  public?: boolean;
  /** Any product codes associated with the AMI. */
  productCodes?: ProductCode[];
  /** The architecture of the image. */
  architecture?: Architecture;
  /** The type of image. */
  imageType?: ImageType;
  /** The kernel associated with the image, if any. Only applicable for machine images. */
  kernelId?: string;
  /** The RAM disk associated with the image, if any. Only applicable for machine images. */
  ramdiskId?: string;
  /** This value is set to windows for Windows AMIs; otherwise, it is blank. */
  platform?: Platform;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSchema: Schema<Image> = s.object<Image>(
  {
    platformDetails: s.optional(s.string()),
    usageOperation: s.optional(s.string()),
    blockDeviceMappings: s.optional(s.array(s.lazy(() => blockDeviceMappingSchema))),
    description: s.optional(s.string()),
    enaSupport: s.optional(s.boolean()),
    hypervisor: s.optional(s.lazy(() => hypervisorSchema)),
    imageOwnerAlias: s.optional(s.string()),
    name: s.optional(s.string()),
    rootDeviceName: s.optional(s.string()),
    rootDeviceType: s.optional(s.lazy(() => rootDeviceTypeSchema)),
    sriovNetSupport: s.optional(s.string()),
    stateReason: s.optional(s.lazy(() => stateReasonSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    virtualizationType: s.optional(s.lazy(() => virtualizationTypeSchema)),
    bootMode: s.optional(s.lazy(() => bootModeSchema)),
    tpmSupport: s.optional(s.lazy(() => tpmSupportSchema)),
    deprecationTime: s.optional(s.string()),
    imdsSupport: s.optional(s.lazy(() => imdsSupportSchema)),
    sourceInstanceId: s.optional(s.string()),
    deregistrationProtection: s.optional(s.string()),
    lastLaunchedTime: s.optional(s.string()),
    imageAllowed: s.optional(s.boolean()),
    sourceImageId: s.optional(s.string()),
    sourceImageRegion: s.optional(s.string()),
    freeTierEligible: s.optional(s.boolean()),
    publicSsmParameterName: s.optional(s.string()),
    imageWatermarks: s.optional(s.array(s.lazy(() => imageWatermarkSchema))),
    scanResults: s.optional(s.lazy(() => scanResultsSchema)),
    instanceTypeSpecification: s.optional(s.lazy(() => instanceTypeSpecificationSchema)),
    imageId: s.optional(s.string()),
    imageLocation: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    ownerId: s.optional(s.string()),
    creationDate: s.optional(s.string()),
    public: s.optional(s.boolean()),
    productCodes: s.optional(s.array(s.lazy(() => productCodeSchema))),
    architecture: s.optional(s.lazy(() => architectureSchema)),
    imageType: s.optional(s.lazy(() => imageTypeSchema)),
    kernelId: s.optional(s.string()),
    ramdiskId: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformSchema)),
    _keysMap: {
      platformDetails: "PlatformDetails",
      usageOperation: "UsageOperation",
      blockDeviceMappings: "BlockDeviceMappings",
      description: "Description",
      enaSupport: "EnaSupport",
      hypervisor: "Hypervisor",
      imageOwnerAlias: "ImageOwnerAlias",
      name: "Name",
      rootDeviceName: "RootDeviceName",
      rootDeviceType: "RootDeviceType",
      sriovNetSupport: "SriovNetSupport",
      stateReason: "StateReason",
      tags: "Tags",
      virtualizationType: "VirtualizationType",
      bootMode: "BootMode",
      tpmSupport: "TpmSupport",
      deprecationTime: "DeprecationTime",
      imdsSupport: "ImdsSupport",
      sourceInstanceId: "SourceInstanceId",
      deregistrationProtection: "DeregistrationProtection",
      lastLaunchedTime: "LastLaunchedTime",
      imageAllowed: "ImageAllowed",
      sourceImageId: "SourceImageId",
      sourceImageRegion: "SourceImageRegion",
      freeTierEligible: "FreeTierEligible",
      publicSsmParameterName: "PublicSsmParameterName",
      imageWatermarks: "ImageWatermarks",
      scanResults: "ScanResults",
      instanceTypeSpecification: "InstanceTypeSpecification",
      imageId: "ImageId",
      imageLocation: "ImageLocation",
      state: "State",
      ownerId: "OwnerId",
      creationDate: "CreationDate",
      public: "Public",
      productCodes: "ProductCodes",
      architecture: "Architecture",
      imageType: "ImageType",
      kernelId: "KernelId",
      ramdiskId: "RamdiskId",
      platform: "Platform",
    },
  },
  { additionalProperties: s.json() },
);
