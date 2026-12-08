import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enableFastSnapshotRestoreStateErrorItemSchema,
  type EnableFastSnapshotRestoreStateErrorItem,
} from "./enable-fast-snapshot-restore-state-error-item.js";

export type EnableFastSnapshotRestoreErrorItem = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The errors. */
  fastSnapshotRestoreStateErrors?: EnableFastSnapshotRestoreStateErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableFastSnapshotRestoreErrorItemSchema: Schema<EnableFastSnapshotRestoreErrorItem> =
  s.object<EnableFastSnapshotRestoreErrorItem>(
    {
      snapshotId: s.optional(s.string()),
      fastSnapshotRestoreStateErrors: s.optional(
        s.array(s.lazy(() => enableFastSnapshotRestoreStateErrorItemSchema)),
      ),
      _keysMap: {
        snapshotId: "SnapshotId",
        fastSnapshotRestoreStateErrors: "FastSnapshotRestoreStateErrors",
      },
    },
    { additionalProperties: s.json() },
  );
