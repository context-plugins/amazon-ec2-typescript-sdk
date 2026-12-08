import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  disableFastSnapshotRestoreStateErrorSchema,
  type DisableFastSnapshotRestoreStateError,
} from "./disable-fast-snapshot-restore-state-error.js";

export type DisableFastSnapshotRestoreStateErrorItem = {
  /** The Availability Zone. */
  availabilityZone?: string;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  error?: DisableFastSnapshotRestoreStateError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableFastSnapshotRestoreStateErrorItemSchema: Schema<DisableFastSnapshotRestoreStateErrorItem> =
  s.object<DisableFastSnapshotRestoreStateErrorItem>(
    {
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      error: s.optional(s.lazy(() => disableFastSnapshotRestoreStateErrorSchema)),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        error: "Error",
      },
    },
    { additionalProperties: s.json() },
  );
