import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current state of the snapshot. */
export const StateAmazonElasticComputeCloudSnapshotApi = {
  Pending: "pending",
  Completed: "completed",
  Error: "error",
  Recoverable: "recoverable",
  Recovering: "recovering",
} as const;
export type StateAmazonElasticComputeCloudSnapshotApi =
  | (typeof StateAmazonElasticComputeCloudSnapshotApi)[keyof typeof StateAmazonElasticComputeCloudSnapshotApi]
  | (string & {});

export const stateAmazonElasticComputeCloudSnapshotApiSchema: EnumSchema<StateAmazonElasticComputeCloudSnapshotApi> =
  s.enumOf<StateAmazonElasticComputeCloudSnapshotApi>(StateAmazonElasticComputeCloudSnapshotApi);
