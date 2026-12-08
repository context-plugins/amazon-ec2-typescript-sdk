import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupAmazonElasticComputeCloudSnapshotAttributeApiSchema,
  type GroupAmazonElasticComputeCloudSnapshotAttributeApi,
} from "./group-amazon-elastic-compute-cloud-snapshot-attribute-api.js";

export type CreateVolumePermission = {
  /** The ID of the Amazon Web Services account to be added or removed. */
  userId?: string;
  /** The group to be added or removed. The possible value is all. */
  group?: GroupAmazonElasticComputeCloudSnapshotAttributeApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVolumePermissionSchema: Schema<CreateVolumePermission> = s.object<CreateVolumePermission>(
  {
    userId: s.optional(s.string()),
    group: s.optional(s.lazy(() => groupAmazonElasticComputeCloudSnapshotAttributeApiSchema)),
    _keysMap: {
      userId: "UserId",
      group: "Group",
    },
  },
  { additionalProperties: s.json() },
);
