import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storageTierWithoutStandardSchema,
  type StorageTierWithoutStandard,
} from "./storage-tier-without-standard.js";

export type ModifySnapshotTierRequest = {
  /** The ID of the snapshot. */
  snapshotId: string;
  /** The name of the storage tier. You must specify archive. */
  storageTier?: StorageTierWithoutStandard;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifySnapshotTierRequestSchema: Schema<ModifySnapshotTierRequest> =
  s.object<ModifySnapshotTierRequest>(
    {
      snapshotId: s.string(),
      storageTier: s.optional(s.lazy(() => storageTierWithoutStandardSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        snapshotId: "SnapshotId",
        storageTier: "StorageTier",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
