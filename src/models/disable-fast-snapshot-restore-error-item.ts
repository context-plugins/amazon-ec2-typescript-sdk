import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  disableFastSnapshotRestoreStateErrorItemSchema,
  type DisableFastSnapshotRestoreStateErrorItem,
} from "./disable-fast-snapshot-restore-state-error-item.js";

export type DisableFastSnapshotRestoreErrorItem = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The errors. */
  fastSnapshotRestoreStateErrors?: DisableFastSnapshotRestoreStateErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableFastSnapshotRestoreErrorItemSchema: Schema<DisableFastSnapshotRestoreErrorItem> =
  s.object<DisableFastSnapshotRestoreErrorItem>(
    {
      snapshotId: s.optional(s.string()),
      fastSnapshotRestoreStateErrors: s.optional(
        s.array(s.lazy(() => disableFastSnapshotRestoreStateErrorItemSchema)),
      ),
      _keysMap: {
        snapshotId: "SnapshotId",
        fastSnapshotRestoreStateErrors: "FastSnapshotRestoreStateErrors",
      },
    },
    { additionalProperties: s.json() },
  );
