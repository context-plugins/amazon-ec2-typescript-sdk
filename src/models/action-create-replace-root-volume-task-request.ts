import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateReplaceRootVolumeTaskRequest = {
  /** @default "CreateReplaceRootVolumeTask" */
  action?: "CreateReplaceRootVolumeTask";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance for which to replace the root volume. */
  instanceId: string;
  /**
   * The ID of the snapshot from which to restore the replacement root volume. The specified
   * snapshot must be a snapshot that you previously created from the original root volume. If you
   * want to restore the replacement root volume to the initial launch state, if you want to restore
   * the replacement root volume from an AMI, or if you want to replace the root volume with a
   * specified volume, omit this parameter.
   */
  snapshotId?: string;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If you
   * do not specify a client token, a randomly generated token is used for the request to ensure
   * idempotency. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to apply to the root volume replacement task. */
  tagSpecifications?: TagSpecification[];
  /**
   * The ID of the AMI to use to restore the root volume. The specified AMI must have the same
   * product code, billing information, architecture type, and virtualization type as that of the
   * instance. If you want to restore the replacement volume from a specific snapshot, if you want
   * to restore it to its launch state, or if you want to replace the root volume with a specified
   * volume, omit this parameter.
   */
  imageId?: string;
  /**
   * Indicates whether to automatically delete the original root volume after the root volume
   * replacement task completes. To delete the original root volume, specify true. If you choose to
   * keep the original root volume after the replacement task completes, you must manually delete it
   * when you no longer need it.
   */
  deleteReplacedRootVolume?: boolean;
  /**
   * Specifies the Amazon EBS Provisioned Rate for Volume Initialization (volume initialization
   * rate), in MiB/s, at which to download the snapshot blocks from Amazon S3 to the replacement
   * root volume. This is also known as volume initialization. Specifying a volume initialization
   * rate ensures that the volume is initialized at a predictable and consistent rate after
   * creation. Omit this parameter if: You want to create the volume using fast snapshot restore.
   * You must specify a snapshot that is enabled for fast snapshot restore. In this case, the volume
   * is fully initialized at creation. If you specify
   */
  volumeInitializationRate?: number;
  /**
   * The ID of the volume to use as the replacement root volume. The specified volume must be in the
   * same Availability Zone as the instance, must be in the available state, and must not be
   * attached to an instance. If the original root volume is encrypted, the specified volume must
   * also be encrypted. If you want to restore the replacement root volume from a specific snapshot,
   * an AMI, or to its launch state, omit this parameter.
   */
  volumeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateReplaceRootVolumeTaskRequestSchema: Schema<ActionCreateReplaceRootVolumeTaskRequest> =
  s.object<ActionCreateReplaceRootVolumeTaskRequest>(
    {
      action: s.defaulted(s.literal("CreateReplaceRootVolumeTask"), "CreateReplaceRootVolumeTask"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      snapshotId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      imageId: s.optional(s.string()),
      deleteReplacedRootVolume: s.optional(s.boolean()),
      volumeInitializationRate: s.optional(s.int()),
      volumeId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        snapshotId: "SnapshotId",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
        imageId: "ImageId",
        deleteReplacedRootVolume: "DeleteReplacedRootVolume",
        volumeInitializationRate: "VolumeInitializationRate",
        volumeId: "VolumeId",
      },
    },
    { additionalProperties: s.json() },
  );
