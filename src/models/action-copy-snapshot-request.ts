import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCopySnapshotRequest = {
  /** @default "CopySnapshot" */
  action?: "CopySnapshot";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** A description for the EBS snapshot. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the Outpost to which to copy the snapshot. Only supported
   * when copying a snapshot to an Outpost. For more information, see Copy snapshots from an Amazon
   * Web Services Region to an Outpost in the Amazon EBS User Guide.
   */
  destinationOutpostArn?: string;
  /**
   * The destination Region to use in the PresignedUrl parameter of a snapshot copy operation. This
   * parameter is only valid for specifying the destination Region in a PresignedUrl parameter,
   * where it is required. The snapshot copy is sent to the regional endpoint that you sent the HTTP
   * request to (for example, ec2.us-east-1.amazonaws.com). With the CLI, this is specified using
   * the --region parameter or the default Region in your Amazon Web Services configuration file.
   */
  destinationRegion?: string;
  /**
   * To encrypt a copy of an unencrypted snapshot if encryption by default is not enabled, enable
   * encryption using this parameter. Otherwise, omit this parameter. Copies of encrypted snapshots
   * are encrypted, even if you omit this parameter and encryption by default is not enabled. You
   * cannot set this parameter to false. For more information, see Amazon EBS encryption in the
   * Amazon EBS User Guide.
   */
  encrypted?: boolean;
  /**
   * The identifier of the KMS key to use for Amazon EBS encryption. If this parameter is not
   * specified, your KMS key for Amazon EBS is used. If KmsKeyId is specified, the encrypted state
   * must be true. You can specify the KMS key using any of the following: Key ID. For example,
   * 1234abcd-12ab-34cd-56ef-1234567890ab. Key alias. For example, alias/ExampleAlias. Key ARN. For
   * example, arn:aws:kms:us-east-1:012345678910:key/1234abcd-12ab-34cd-56ef-1234567890ab. Alias
   * ARN. For example, arn:aws:kms:us-east-1:012345678910:alias/ExampleAlias. Amazon Web Services
   * authenticates the KMS key asynchronously. Ther
   */
  kmsKeyId?: string;
  /**
   * When you copy an encrypted source snapshot using the Amazon EC2 Query API, you must supply a
   * pre-signed URL. This parameter is optional for unencrypted snapshots. For more information, see
   * Query requests. The PresignedUrl should use the snapshot source endpoint, the CopySnapshot
   * action, and include the SourceRegion, SourceSnapshotId, and DestinationRegion parameters. The
   * PresignedUrl must be signed using Amazon Web Services Signature Version 4. Because EBS
   * snapshots are stored in Amazon S3, the signing algorithm for this parameter uses the same logic
   * that is described in Authenticating Request
   */
  presignedUrl?: string;
  /** The ID of the Region that contains the snapshot to be copied. */
  sourceRegion: string;
  /** The ID of the EBS snapshot to copy. */
  sourceSnapshotId: string;
  /** The tags to apply to the new snapshot. */
  tagSpecifications?: TagSpecification[];
  /**
   * Not supported when copying snapshots to or from Local Zones or Outposts. Specify a completion
   * duration, in 15 minute increments, to initiate a time-based snapshot copy. Time-based snapshot
   * copy operations complete within the specified duration. For more information, see Time-based
   * copies. If you do not specify a value, the snapshot copy operation is completed on a
   * best-effort basis.
   */
  completionDurationMinutes?: number;
  /**
   * The Local Zone, for example, cn-north-1-pkx-1a to which to copy the snapshot. Only supported
   * when copying a snapshot to a Local Zone.
   */
  destinationAvailabilityZone?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopySnapshotRequestSchema: Schema<ActionCopySnapshotRequest> =
  s.object<ActionCopySnapshotRequest>(
    {
      action: s.defaulted(s.literal("CopySnapshot"), "CopySnapshot"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      description: s.optional(s.string()),
      destinationOutpostArn: s.optional(s.string()),
      destinationRegion: s.optional(s.string()),
      encrypted: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      presignedUrl: s.optional(s.string()),
      sourceRegion: s.string(),
      sourceSnapshotId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      completionDurationMinutes: s.optional(s.int()),
      destinationAvailabilityZone: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        description: "Description",
        destinationOutpostArn: "DestinationOutpostArn",
        destinationRegion: "DestinationRegion",
        encrypted: "Encrypted",
        kmsKeyId: "KmsKeyId",
        presignedUrl: "PresignedUrl",
        sourceRegion: "SourceRegion",
        sourceSnapshotId: "SourceSnapshotId",
        tagSpecifications: "TagSpecifications",
        completionDurationMinutes: "CompletionDurationMinutes",
        destinationAvailabilityZone: "DestinationAvailabilityZone",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
