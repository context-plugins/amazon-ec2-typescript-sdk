import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The group to be added or removed. The possible value is all. */
export const GroupAmazonElasticComputeCloudSnapshotAttributeApi = {
  All: "all",
} as const;
export type GroupAmazonElasticComputeCloudSnapshotAttributeApi =
  | (typeof GroupAmazonElasticComputeCloudSnapshotAttributeApi)[keyof typeof GroupAmazonElasticComputeCloudSnapshotAttributeApi]
  | (string & {});

export const groupAmazonElasticComputeCloudSnapshotAttributeApiSchema: EnumSchema<GroupAmazonElasticComputeCloudSnapshotAttributeApi> =
  s.enumOf<GroupAmazonElasticComputeCloudSnapshotAttributeApi>(
    GroupAmazonElasticComputeCloudSnapshotAttributeApi,
  );
