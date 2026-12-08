import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCopyImageRequest = {
  /** @default "CopyImage" */
  action?: "CopyImage";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more
   * information, see Ensuring idempotency in Amazon EC2 API requests in the Amazon EC2 API
   * Reference.
   */
  clientToken?: string;
  /** A description for the new AMI. */
  description?: string;
  /**
   * Specifies whether to encrypt the snapshots of the copied image. You can encrypt a copy of an
   * unencrypted snapshot, but you cannot create an unencrypted copy of an encrypted snapshot. The
   * default KMS key for Amazon EBS is used unless you specify a non-default Key Management Service
   * (KMS) KMS key using KmsKeyId. For more information, see Use encryption with EBS-backed AMIs in
   * the Amazon EC2 User Guide.
   */
  encrypted?: boolean;
  /**
   * The identifier of the symmetric Key Management Service (KMS) KMS key to use when creating
   * encrypted volumes. If this parameter is not specified, your Amazon Web Services managed KMS key
   * for Amazon EBS is used. If you specify a KMS key, you must also set the encrypted state to
   * true. You can specify a KMS key using any of the following: Key ID. For example,
   * 1234abcd-12ab-34cd-56ef-1234567890ab. Key alias. For example, alias/ExampleAlias. Key ARN. For
   * example, arn:aws:kms:us-east-1:012345678910:key/1234abcd-12ab-34cd-56ef-1234567890ab. Alias
   * ARN. For example, arn:aws:kms:us-east-1:012345678910:al
   */
  kmsKeyId?: string;
  /** The name of the new AMI. */
  name: string;
  /** The ID of the AMI to copy. */
  sourceImageId: string;
  /** The name of the Region that contains the AMI to copy. */
  sourceRegion: string;
  /**
   * The Amazon Resource Name (ARN) of the Outpost for the new AMI. Only specify this parameter when
   * copying an AMI from an Amazon Web Services Region to an Outpost. The AMI must be in the Region
   * of the destination Outpost. You can't copy an AMI from an Outpost to a Region, from one Outpost
   * to another, or within the same Outpost. For more information, see Copy AMIs from an Amazon Web
   * Services Region to an Outpost in the Amazon EBS User Guide. Only one of
   * DestinationAvailabilityZone, DestinationAvailabilityZoneId, or DestinationOutpostArn can be
   * specified.
   */
  destinationOutpostArn?: string;
  /**
   * Specifies whether to copy your user-defined AMI tags to the new AMI. The following tags are not
   * be copied: System tags (prefixed with aws:) For public and shared AMIs, user-defined tags that
   * are attached by other Amazon Web Services accounts, except tags with the ec2:SharedTag/ prefix.
   * For more information about tag sharing, see Sharing tags in the Amazon EC2 User Guide. Default:
   * Your user-defined AMI tags are not copied.
   */
  copyImageTags?: boolean;
  /**
   * The tags to apply to the new AMI and new snapshots. You can tag the AMI, the snapshots, or
   * both. To tag the new AMI, the value for ResourceType must be image. To tag the new snapshots,
   * the value for ResourceType must be snapshot. The same tag is applied to all the new snapshots.
   * If you specify other values for ResourceType, the request fails. To tag an AMI or snapshot
   * after it has been created, see CreateTags.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * Specify a completion duration, in 15 minute increments, to initiate a time-based AMI copy. The
   * specified completion duration applies to each of the snapshots associated with the AMI. Each
   * snapshot associated with the AMI will be completed within the specified completion duration,
   * with copy throughput automatically adjusted for each snapshot based on its size to meet the
   * timing target. If you do not specify a value, the AMI copy operation is completed on a
   * best-effort basis. This parameter is not supported when copying an AMI to or from a Local Zone,
   * or to an Outpost. For more information, see
   */
  snapshotCopyCompletionDurationMinutes?: number;
  /**
   * The Local Zone for the new AMI (for example, cn-north-1-pkx-1a). Only one of
   * DestinationAvailabilityZone, DestinationAvailabilityZoneId, or DestinationOutpostArn can be
   * specified.
   */
  destinationAvailabilityZone?: string;
  /**
   * The ID of the Local Zone for the new AMI (for example, cnn1-pkx1-az1). Only one of
   * DestinationAvailabilityZone, DestinationAvailabilityZoneId, or DestinationOutpostArn can be
   * specified.
   */
  destinationAvailabilityZoneId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopyImageRequestSchema: Schema<ActionCopyImageRequest> = s.object<ActionCopyImageRequest>(
  {
    action: s.defaulted(s.literal("CopyImage"), "CopyImage"),
    version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
    clientToken: s.optional(s.string()),
    description: s.optional(s.string()),
    encrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    name: s.string(),
    sourceImageId: s.string(),
    sourceRegion: s.string(),
    destinationOutpostArn: s.optional(s.string()),
    copyImageTags: s.optional(s.boolean()),
    tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
    snapshotCopyCompletionDurationMinutes: s.optional(s.int()),
    destinationAvailabilityZone: s.optional(s.string()),
    destinationAvailabilityZoneId: s.optional(s.string()),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      action: "Action",
      version: "Version",
      clientToken: "ClientToken",
      description: "Description",
      encrypted: "Encrypted",
      kmsKeyId: "KmsKeyId",
      name: "Name",
      sourceImageId: "SourceImageId",
      sourceRegion: "SourceRegion",
      destinationOutpostArn: "DestinationOutpostArn",
      copyImageTags: "CopyImageTags",
      tagSpecifications: "TagSpecifications",
      snapshotCopyCompletionDurationMinutes: "SnapshotCopyCompletionDurationMinutes",
      destinationAvailabilityZone: "DestinationAvailabilityZone",
      destinationAvailabilityZoneId: "DestinationAvailabilityZoneId",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
