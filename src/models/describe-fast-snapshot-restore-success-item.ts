import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudFastSnapshotRestoreApiSchema,
  type StateAmazonElasticComputeCloudFastSnapshotRestoreApi,
} from "./state-amazon-elastic-compute-cloud-fast-snapshot-restore-api.js";

export type DescribeFastSnapshotRestoreSuccessItem = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The Availability Zone. */
  availabilityZone?: string;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  /** The state of fast snapshot restores. */
  state?: StateAmazonElasticComputeCloudFastSnapshotRestoreApi;
  /**
   * The reason for the state transition. The possible values are as follows: Client.UserInitiated -
   * The state successfully transitioned to enabling or disabling. Client.UserInitiated - Lifecycle
   * state transition - The state successfully transitioned to optimizing, enabled, or disabled.
   */
  stateTransitionReason?: string;
  /**
   * The ID of the Amazon Web Services account that enabled fast snapshot restores on the snapshot.
   */
  ownerId?: string;
  /**
   * The Amazon Web Services owner alias that enabled fast snapshot restores on the snapshot. This
   * is intended for future use.
   */
  ownerAlias?: string;
  /** The time at which fast snapshot restores entered the enabling state. */
  enablingTime?: Date;
  /** The time at which fast snapshot restores entered the optimizing state. */
  optimizingTime?: Date;
  /** The time at which fast snapshot restores entered the enabled state. */
  enabledTime?: Date;
  /** The time at which fast snapshot restores entered the disabling state. */
  disablingTime?: Date;
  /** The time at which fast snapshot restores entered the disabled state. */
  disabledTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFastSnapshotRestoreSuccessItemSchema: Schema<DescribeFastSnapshotRestoreSuccessItem> =
  s.object<DescribeFastSnapshotRestoreSuccessItem>(
    {
      snapshotId: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudFastSnapshotRestoreApiSchema)),
      stateTransitionReason: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      ownerAlias: s.optional(s.string()),
      enablingTime: s.optional(s.dateTime()),
      optimizingTime: s.optional(s.dateTime()),
      enabledTime: s.optional(s.dateTime()),
      disablingTime: s.optional(s.dateTime()),
      disabledTime: s.optional(s.dateTime()),
      _keysMap: {
        snapshotId: "SnapshotId",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        state: "State",
        stateTransitionReason: "StateTransitionReason",
        ownerId: "OwnerId",
        ownerAlias: "OwnerAlias",
        enablingTime: "EnablingTime",
        optimizingTime: "OptimizingTime",
        enabledTime: "EnabledTime",
        disablingTime: "DisablingTime",
        disabledTime: "DisabledTime",
      },
    },
    { additionalProperties: s.json() },
  );
