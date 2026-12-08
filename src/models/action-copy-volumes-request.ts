import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import { volumeTypeVariantBunrtjSchema, type VolumeTypeVariantBunrtj } from "./volume-type-variant-bunrtj.js";

export type ActionCopyVolumesRequest = {
  /** @default "CopyVolumes" */
  action?: "CopyVolumes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the source EBS volume to copy. */
  sourceVolumeId: string;
  /**
   * The number of I/O operations per second (IOPS) to provision for the volume copy. Required for
   * io1 and io2 volumes. Optional for gp3 volumes. Omit for all other volume types. Full
   * provisioned IOPS performance can be achieved only once the volume copy is fully initialized.
   * Valid ranges: gp3: 3,000 (default) - 80,000 IOPS io1: 100 - 64,000 IOPS io2: 100 - 256,000 IOPS
   * Instances built on the Nitro System can support up to 256,000 IOPS. Other instances can support
   * up to 32,000 IOPS.
   */
  iops?: number;
  /**
   * The size of the volume copy, in GiBs. The size must be equal to or greater than the size of the
   * source volume. If not specified, the size defaults to the size of the source volume. Maximum
   * supported sizes: gp2: 16,384 GiB gp3: 65,536 GiB io1: 16,384 GiB io2: 65,536 GiB st1 and sc1:
   * 16,384 GiB standard: 1024 GiB
   */
  size?: number;
  /** The volume type for the volume copy. If not specified, the volume type defaults to gp2. */
  volumeType?: VolumeTypeVariantBunrtj;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to apply to the volume copy during creation. */
  tagSpecifications?: TagSpecification[];
  /**
   * Indicates whether to enable Amazon EBS Multi-Attach for the volume copy. If you enable
   * Multi-Attach, you can attach the volume to up to 16 Nitro instances in the same Availability
   * Zone simultaneously. Supported with io1 and io2 volumes only. For more information, see Amazon
   * EBS Multi-Attach.
   */
  multiAttachEnabled?: boolean;
  /**
   * The throughput to provision for the volume copy, in MiB/s. Supported for gp3 volumes only. Omit
   * for all other volume types. Full provisioned throughput performance can be achieved only once
   * the volume copy is fully initialized. Valid Range: 125 - 2000 MiB/s
   */
  throughput?: number;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /**
   * Indicates whether to encrypt the volume copy. If the source volume is encrypted, the service
   * always encrypts the copy regardless of this value. Set to true to encrypt a copy of an
   * unencrypted source volume during the copy operation. If you set Encrypted to true but do not
   * specify KmsKeyId, the service uses the default KMS key for EBS encryption in your account.
   */
  encrypted?: boolean;
  /**
   * The identifier of the KMS key to use for encryption of the volume copy. Specify a symmetric
   * encryption KMS key. You can specify a KMS key using the key ID, key ARN, alias name, or alias
   * ARN. If you set Encrypted to true but do not specify this parameter, the service uses the
   * default KMS key for EBS encryption in your account. For cross-account volume copies, this must
   * be a KMS key in the calling account.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopyVolumesRequestSchema: Schema<ActionCopyVolumesRequest> =
  s.object<ActionCopyVolumesRequest>(
    {
      action: s.defaulted(s.literal("CopyVolumes"), "CopyVolumes"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      sourceVolumeId: s.string(),
      iops: s.optional(s.int()),
      size: s.optional(s.int()),
      volumeType: s.optional(s.lazy(() => volumeTypeVariantBunrtjSchema)),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      multiAttachEnabled: s.optional(s.boolean()),
      throughput: s.optional(s.int()),
      clientToken: s.optional(s.string()),
      encrypted: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceVolumeId: "SourceVolumeId",
        iops: "Iops",
        size: "Size",
        volumeType: "VolumeType",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
        multiAttachEnabled: "MultiAttachEnabled",
        throughput: "Throughput",
        clientToken: "ClientToken",
        encrypted: "Encrypted",
        kmsKeyId: "KmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
