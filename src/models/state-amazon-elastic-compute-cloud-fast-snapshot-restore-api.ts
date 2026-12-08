import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of fast snapshot restores. */
export const StateAmazonElasticComputeCloudFastSnapshotRestoreApi = {
  Enabling: "enabling",
  Optimizing: "optimizing",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type StateAmazonElasticComputeCloudFastSnapshotRestoreApi =
  | (typeof StateAmazonElasticComputeCloudFastSnapshotRestoreApi)[keyof typeof StateAmazonElasticComputeCloudFastSnapshotRestoreApi]
  | (string & {});

export const stateAmazonElasticComputeCloudFastSnapshotRestoreApiSchema: EnumSchema<StateAmazonElasticComputeCloudFastSnapshotRestoreApi> =
  s.enumOf<StateAmazonElasticComputeCloudFastSnapshotRestoreApi>(
    StateAmazonElasticComputeCloudFastSnapshotRestoreApi,
  );
