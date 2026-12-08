import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseTypeSchema, type SseType } from "./sse-type.js";
import {
  stateAmazonElasticComputeCloudSnapshotApiSchema,
  type StateAmazonElasticComputeCloudSnapshotApi,
} from "./state-amazon-elastic-compute-cloud-snapshot-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type SnapshotInfo = {
  /** Description specified by the CreateSnapshotRequest that has been applied to all snapshots. */
  description?: string;
  /** Tags associated with this snapshot. */
  tags?: Tag[];
  /** Indicates whether the snapshot is encrypted. */
  encrypted?: boolean;
  /** Source volume from which this snapshot was created. */
  volumeId?: string;
  /** Current state of the snapshot. */
  state?: StateAmazonElasticComputeCloudSnapshotApi;
  /** Size of the volume from which this snapshot was created. */
  volumeSize?: number;
  /**
   * Time this snapshot was started. This is the same for all snapshots initiated by the same
   * request.
   */
  startTime?: Date;
  /** Progress this snapshot has made towards completing. */
  progress?: string;
  /** Account id used when creating this snapshot. */
  ownerId?: string;
  /** Snapshot id that can be used to describe this snapshot. */
  snapshotId?: string;
  /**
   * The ARN of the Outpost on which the snapshot is stored. For more information, see Amazon EBS
   * local snapshots on Outposts in the Amazon EBS User Guide.
   */
  outpostArn?: string;
  /** Reserved for future use. */
  sseType?: SseType;
  /**
   * The Availability Zone or Local Zone of the snapshots. For example, us-west-1a (Availability
   * Zone) or us-west-2-lax-1a (Local Zone).
   */
  availabilityZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotInfoSchema: Schema<SnapshotInfo> = s.object<SnapshotInfo>(
  {
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    encrypted: s.optional(s.boolean()),
    volumeId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudSnapshotApiSchema)),
    volumeSize: s.optional(s.int()),
    startTime: s.optional(s.dateTime()),
    progress: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    sseType: s.optional(s.lazy(() => sseTypeSchema)),
    availabilityZone: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      tags: "Tags",
      encrypted: "Encrypted",
      volumeId: "VolumeId",
      state: "State",
      volumeSize: "VolumeSize",
      startTime: "StartTime",
      progress: "Progress",
      ownerId: "OwnerId",
      snapshotId: "SnapshotId",
      outpostArn: "OutpostArn",
      sseType: "SseType",
      availabilityZone: "AvailabilityZone",
    },
  },
  { additionalProperties: s.json() },
);
