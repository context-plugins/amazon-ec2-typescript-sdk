import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enableFastSnapshotRestoreStateErrorSchema,
  type EnableFastSnapshotRestoreStateError,
} from "./enable-fast-snapshot-restore-state-error.js";

export type EnableFastSnapshotRestoreStateErrorItem = {
  /** The Availability Zone. */
  availabilityZone?: string;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  error?: EnableFastSnapshotRestoreStateError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableFastSnapshotRestoreStateErrorItemSchema: Schema<EnableFastSnapshotRestoreStateErrorItem> =
  s.object<EnableFastSnapshotRestoreStateErrorItem>(
    {
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      error: s.optional(s.lazy(() => enableFastSnapshotRestoreStateErrorSchema)),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        error: "Error",
      },
    },
    { additionalProperties: s.json() },
  );
