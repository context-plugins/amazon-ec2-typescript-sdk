import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bootModeVariantKqcoioSchema, type BootModeVariantKqcoio } from "./boot-mode-variant-kqcoio.js";
import { clientDataSchema, type ClientData } from "./client-data.js";
import { imageDiskContainerSchema, type ImageDiskContainer } from "./image-disk-container.js";
import {
  importImageLicenseConfigurationRequestSchema,
  type ImportImageLicenseConfigurationRequest,
} from "./import-image-license-configuration-request.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionImportImageRequest = {
  /** @default "ImportImage" */
  action?: "ImportImage";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The architecture of the virtual machine. Valid values: i386 | x86_64 */
  architecture?: string;
  clientData?: ClientData;
  /** The token to enable idempotency for VM import requests. */
  clientToken?: string;
  /** A description string for the import image task. */
  description?: string;
  /** Information about the disk containers. */
  diskContainers?: ImageDiskContainer[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Specifies whether the destination AMI of the imported image should be encrypted. The default
   * KMS key for EBS is used unless you specify a non-default KMS key using KmsKeyId. For more
   * information, see Amazon EBS Encryption in the Amazon Elastic Compute Cloud User Guide.
   */
  encrypted?: boolean;
  /** The target hypervisor platform. Valid values: xen */
  hypervisor?: string;
  /**
   * An identifier for the symmetric KMS key to use when creating the encrypted AMI. This parameter
   * is only required if you want to use a non-default KMS key; if this parameter is not specified,
   * the default KMS key for EBS is used. If a KmsKeyId is specified, the Encrypted flag must also
   * be set. The KMS key identifier may be provided in any of the following formats: Key ID Key
   * alias ARN using key ID. The ID ARN contains the arn:aws:kms namespace, followed by the Region
   * of the key, the Amazon Web Services account ID of the key owner, the key namespace, and then
   * the key ID. For example, arn:aws:kms:u
   */
  kmsKeyId?: string;
  /**
   * The license type to be used for the Amazon Machine Image (AMI) after importing. Specify AWS to
   * replace the source-system license with an Amazon Web Services license or BYOL to retain the
   * source-system license. Leaving this parameter undefined is the same as choosing AWS when
   * importing a Windows Server operating system, and the same as choosing BYOL when importing a
   * Windows client operating system (such as Windows 10) or a Linux operating system. To use BYOL,
   * you must have existing licenses with rights to use these licenses in a third party cloud, such
   * as Amazon Web Services. For more informati
   */
  licenseType?: string;
  /**
   * The operating system of the virtual machine. If you import a VM that is compatible with Unified
   * Extensible Firmware Interface (UEFI) using an EBS snapshot, you must specify a value for the
   * platform. Valid values: Windows | Linux
   */
  platform?: string;
  /** The name of the role to use when not using the default role, 'vmimport'. */
  roleName?: string;
  /** The ARNs of the license configurations. */
  licenseSpecifications?: ImportImageLicenseConfigurationRequest[];
  /** The tags to apply to the import image task during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * The usage operation value. For more information, see Licensing options in the VM Import/Export
   * User Guide.
   */
  usageOperation?: string;
  /**
   * The boot mode of the virtual machine. The uefi-preferred boot mode isn't supported for
   * importing images. For more information, see Boot modes in the VM Import/Export User Guide.
   */
  bootMode?: BootModeVariantKqcoio;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionImportImageRequestSchema: Schema<ActionImportImageRequest> =
  s.object<ActionImportImageRequest>(
    {
      action: s.defaulted(s.literal("ImportImage"), "ImportImage"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      architecture: s.optional(s.string()),
      clientData: s.optional(s.lazy(() => clientDataSchema)),
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      diskContainers: s.optional(s.array(s.lazy(() => imageDiskContainerSchema))),
      dryRun: s.optional(s.boolean()),
      encrypted: s.optional(s.boolean()),
      hypervisor: s.optional(s.string()),
      kmsKeyId: s.optional(s.string()),
      licenseType: s.optional(s.string()),
      platform: s.optional(s.string()),
      roleName: s.optional(s.string()),
      licenseSpecifications: s.optional(s.array(s.lazy(() => importImageLicenseConfigurationRequestSchema))),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      usageOperation: s.optional(s.string()),
      bootMode: s.optional(s.lazy(() => bootModeVariantKqcoioSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        architecture: "Architecture",
        clientData: "ClientData",
        clientToken: "ClientToken",
        description: "Description",
        diskContainers: "DiskContainers",
        dryRun: "DryRun",
        encrypted: "Encrypted",
        hypervisor: "Hypervisor",
        kmsKeyId: "KmsKeyId",
        licenseType: "LicenseType",
        platform: "Platform",
        roleName: "RoleName",
        licenseSpecifications: "LicenseSpecifications",
        tagSpecifications: "TagSpecifications",
        usageOperation: "UsageOperation",
        bootMode: "BootMode",
      },
    },
    { additionalProperties: s.json() },
  );
