import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bootModeAmazonElasticComputeCloudOperationsApiSchema,
  type BootModeAmazonElasticComputeCloudOperationsApi,
} from "./boot-mode-amazon-elastic-compute-cloud-operations-api.js";
import {
  importImageLicenseConfigurationResponseSchema,
  type ImportImageLicenseConfigurationResponse,
} from "./import-image-license-configuration-response.js";
import { snapshotDetailSchema, type SnapshotDetail } from "./snapshot-detail.js";
import { tagSchema, type Tag } from "./tag.js";

export type ImportImageTask = {
  /** The architecture of the virtual machine. Valid values: i386 | x86_64 | arm64 */
  architecture?: string;
  /** A description of the import task. */
  description?: string;
  /** Indicates whether the image is encrypted. */
  encrypted?: boolean;
  /** The target hypervisor for the import task. Valid values: xen */
  hypervisor?: string;
  /** The ID of the Amazon Machine Image (AMI) of the imported virtual machine. */
  imageId?: string;
  /** The ID of the import image task. */
  importTaskId?: string;
  /** The identifier for the KMS key that was used to create the encrypted image. */
  kmsKeyId?: string;
  /** The license type of the virtual machine. */
  licenseType?: string;
  /** The description string for the import image task. */
  platform?: string;
  /** The percentage of progress of the import image task. */
  progress?: string;
  /** Information about the snapshots. */
  snapshotDetails?: SnapshotDetail[];
  /** A brief status for the import image task. */
  status?: string;
  /** A descriptive status message for the import image task. */
  statusMessage?: string;
  /** The tags for the import image task. */
  tags?: Tag[];
  /** The ARNs of the license configurations that are associated with the import image task. */
  licenseSpecifications?: ImportImageLicenseConfigurationResponse[];
  /** The usage operation value. */
  usageOperation?: string;
  /** The boot mode of the virtual machine. */
  bootMode?: BootModeAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importImageTaskSchema: Schema<ImportImageTask> = s.object<ImportImageTask>(
  {
    architecture: s.optional(s.string()),
    description: s.optional(s.string()),
    encrypted: s.optional(s.boolean()),
    hypervisor: s.optional(s.string()),
    imageId: s.optional(s.string()),
    importTaskId: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    licenseType: s.optional(s.string()),
    platform: s.optional(s.string()),
    progress: s.optional(s.string()),
    snapshotDetails: s.optional(s.array(s.lazy(() => snapshotDetailSchema))),
    status: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    licenseSpecifications: s.optional(s.array(s.lazy(() => importImageLicenseConfigurationResponseSchema))),
    usageOperation: s.optional(s.string()),
    bootMode: s.optional(s.lazy(() => bootModeAmazonElasticComputeCloudOperationsApiSchema)),
    _keysMap: {
      architecture: "Architecture",
      description: "Description",
      encrypted: "Encrypted",
      hypervisor: "Hypervisor",
      imageId: "ImageId",
      importTaskId: "ImportTaskId",
      kmsKeyId: "KmsKeyId",
      licenseType: "LicenseType",
      platform: "Platform",
      progress: "Progress",
      snapshotDetails: "SnapshotDetails",
      status: "Status",
      statusMessage: "StatusMessage",
      tags: "Tags",
      licenseSpecifications: "LicenseSpecifications",
      usageOperation: "UsageOperation",
      bootMode: "BootMode",
    },
  },
  { additionalProperties: s.json() },
);
