import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  architectureVariantDryvnqSchema,
  type ArchitectureVariantDryvnq,
} from "./architecture-variant-dryvnq.js";
import { blockDeviceMappingSchema, type BlockDeviceMapping } from "./block-device-mapping.js";
import { bootModeVariantEnkyxsSchema, type BootModeVariantEnkyxs } from "./boot-mode-variant-enkyxs.js";
import {
  imdsSupportVariantRznsyoSchema,
  type ImdsSupportVariantRznsyo,
} from "./imds-support-variant-rznsyo.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import { tpmSupportVariantAuxydoSchema, type TpmSupportVariantAuxydo } from "./tpm-support-variant-auxydo.js";

export type ActionRegisterImageRequest = {
  /** @default "RegisterImage" */
  action?: "RegisterImage";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The full path to your AMI manifest in Amazon S3 storage. The specified bucket must have the
   * aws-exec-read canned access control list (ACL) to ensure that it can be accessed by Amazon EC2.
   * For more information, see Canned ACL in the Amazon S3 Service Developer Guide.
   */
  imageLocation?: string;
  /**
   * The billing product codes. Your account must be authorized to specify billing product codes. If
   * your account is not authorized to specify billing product codes, you can publish AMIs that
   * include billable software and list them on the Amazon Web Services Marketplace. You must first
   * register as a seller on the Amazon Web Services Marketplace. For more information, see Getting
   * started as an Amazon Web Services Marketplace seller and AMI-based products in Amazon Web
   * Services Marketplace in the Amazon Web Services Marketplace Seller Guide.
   */
  billingProducts?: string[];
  /**
   * The boot mode of the AMI. A value of uefi-preferred indicates that the AMI supports both UEFI
   * and Legacy BIOS. The operating system contained in the AMI must be configured to support the
   * specified boot mode. For more information, see Instance launch behavior with Amazon EC2 boot
   * modes in the Amazon EC2 User Guide.
   */
  bootMode?: BootModeVariantEnkyxs;
  /**
   * Set to v2.0 to enable Trusted Platform Module (TPM) support. For more information, see NitroTPM
   * in the Amazon EC2 User Guide.
   */
  tpmSupport?: TpmSupportVariantAuxydo;
  /**
   * Base64 representation of the non-volatile UEFI variable store. To retrieve the UEFI data, use
   * the GetInstanceUefiData command. You can inspect and modify the UEFI data by using the
   * python-uefivars tool on GitHub. For more information, see UEFI Secure Boot for Amazon EC2
   * instances in the Amazon EC2 User Guide.
   */
  uefiData?: string;
  /**
   * Set to v2.0 to indicate that IMDSv2 is specified in the AMI. Instances launched from this AMI
   * will have HttpTokens automatically set to required so that, by default, the instance requires
   * that IMDSv2 is used when requesting instance metadata. In addition, HttpPutResponseHopLimit is
   * set to 2. For more information, see Configure the AMI in the Amazon EC2 User Guide. If you set
   * the value to v2.0, make sure that your AMI software can support IMDSv2.
   */
  imdsSupport?: ImdsSupportVariantRznsyo;
  /**
   * The tags to apply to the AMI. To tag the AMI, the value for ResourceType must be image. If you
   * specify another value for ResourceType, the request fails. To tag an AMI after it has been
   * registered, see CreateTags.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * A name for your AMI. Constraints: 3-128 alphanumeric characters, parentheses (()), square
   * brackets ([]), spaces ( ), periods (.), slashes (/), dashes (-), single quotes ('), at-signs
   * (@), or underscores(_)
   */
  name: string;
  /** A description for your AMI. */
  description?: string;
  /**
   * The architecture of the AMI. Default: For Amazon EBS-backed AMIs, i386. For instance
   * store-backed AMIs, the architecture specified in the manifest file.
   */
  architecture?: ArchitectureVariantDryvnq;
  /** The ID of the kernel. */
  kernelId?: string;
  /** The ID of the RAM disk. */
  ramdiskId?: string;
  /** The device name of the root device volume (for example, /dev/sda1). */
  rootDeviceName?: string;
  /**
   * The block device mapping entries. If you specify an Amazon EBS volume using the ID of an Amazon
   * EBS snapshot, you can't specify the encryption state of the volume. If you create an AMI on an
   * Outpost, then all backing snapshots must be on the same Outpost or in the Region of that
   * Outpost. AMIs on an Outpost that include local snapshots can be used to launch instances on the
   * same Outpost only. For more information, Create AMIs from local snapshots in the Amazon EBS
   * User Guide.
   */
  blockDeviceMappings?: BlockDeviceMapping[];
  /** The type of virtualization (hvm | paravirtual). Default: paravirtual */
  virtualizationType?: string;
  /**
   * Set to simple to enable enhanced networking with the Intel 82599 Virtual Function interface for
   * the AMI and any instances that you launch from the AMI. There is no way to disable
   * sriovNetSupport at this time. This option is supported only for HVM AMIs. Specifying this
   * option with a PV AMI can make instances launched from the AMI unreachable.
   */
  sriovNetSupport?: string;
  /**
   * Set to true to enable enhanced networking with ENA for the AMI and any instances that you
   * launch from the AMI. This option is supported only for HVM AMIs. Specifying this option with a
   * PV AMI can make instances launched from the AMI unreachable.
   */
  enaSupport?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRegisterImageRequestSchema: Schema<ActionRegisterImageRequest> =
  s.object<ActionRegisterImageRequest>(
    {
      action: s.defaulted(s.literal("RegisterImage"), "RegisterImage"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageLocation: s.optional(s.string()),
      billingProducts: s.optional(s.array(s.string())),
      bootMode: s.optional(s.lazy(() => bootModeVariantEnkyxsSchema)),
      tpmSupport: s.optional(s.lazy(() => tpmSupportVariantAuxydoSchema)),
      uefiData: s.optional(s.string()),
      imdsSupport: s.optional(s.lazy(() => imdsSupportVariantRznsyoSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      name: s.string(),
      description: s.optional(s.string()),
      architecture: s.optional(s.lazy(() => architectureVariantDryvnqSchema)),
      kernelId: s.optional(s.string()),
      ramdiskId: s.optional(s.string()),
      rootDeviceName: s.optional(s.string()),
      blockDeviceMappings: s.optional(s.array(s.lazy(() => blockDeviceMappingSchema))),
      virtualizationType: s.optional(s.string()),
      sriovNetSupport: s.optional(s.string()),
      enaSupport: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageLocation: "ImageLocation",
        billingProducts: "BillingProducts",
        bootMode: "BootMode",
        tpmSupport: "TpmSupport",
        uefiData: "UefiData",
        imdsSupport: "ImdsSupport",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        name: "Name",
        description: "Description",
        architecture: "Architecture",
        kernelId: "KernelId",
        ramdiskId: "RamdiskId",
        rootDeviceName: "RootDeviceName",
        blockDeviceMappings: "BlockDeviceMappings",
        virtualizationType: "VirtualizationType",
        sriovNetSupport: "SriovNetSupport",
        enaSupport: "EnaSupport",
      },
    },
    { additionalProperties: s.json() },
  );
