import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  importImageLicenseConfigurationResponseSchema,
  type ImportImageLicenseConfigurationResponse,
} from "./import-image-license-configuration-response.js";
import { snapshotDetailSchema, type SnapshotDetail } from "./snapshot-detail.js";
import { tagSchema, type Tag } from "./tag.js";

export type ImportImageResult = {
  /** The architecture of the virtual machine. */
  architecture?: string;
  /** A description of the import task. */
  description?: string;
  /** Indicates whether the AMI is encrypted. */
  encrypted?: boolean;
  /** The target hypervisor of the import task. */
  hypervisor?: string;
  /** The ID of the Amazon Machine Image (AMI) created by the import task. */
  imageId?: string;
  /** The task ID of the import image task. */
  importTaskId?: string;
  /** The identifier for the symmetric KMS key that was used to create the encrypted AMI. */
  kmsKeyId?: string;
  /** The license type of the virtual machine. */
  licenseType?: string;
  /** The operating system of the virtual machine. */
  platform?: string;
  /** The progress of the task. */
  progress?: string;
  /** Information about the snapshots. */
  snapshotDetails?: SnapshotDetail[];
  /** A brief status of the task. */
  status?: string;
  /** A detailed status message of the import task. */
  statusMessage?: string;
  /** The ARNs of the license configurations. */
  licenseSpecifications?: ImportImageLicenseConfigurationResponse[];
  /** Any tags assigned to the import image task. */
  tags?: Tag[];
  /** The usage operation value. */
  usageOperation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importImageResultSchema: Schema<ImportImageResult> = s.object<ImportImageResult>(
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
    licenseSpecifications: s.optional(s.array(s.lazy(() => importImageLicenseConfigurationResponseSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    usageOperation: s.optional(s.string()),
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
      licenseSpecifications: "LicenseSpecifications",
      tags: "Tags",
      usageOperation: "UsageOperation",
    },
  },
  { additionalProperties: s.json() },
);
