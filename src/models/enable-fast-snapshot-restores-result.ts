import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enableFastSnapshotRestoreErrorItemSchema,
  type EnableFastSnapshotRestoreErrorItem,
} from "./enable-fast-snapshot-restore-error-item.js";
import {
  enableFastSnapshotRestoreSuccessItemSchema,
  type EnableFastSnapshotRestoreSuccessItem,
} from "./enable-fast-snapshot-restore-success-item.js";

export type EnableFastSnapshotRestoresResult = {
  /** Information about the snapshots for which fast snapshot restores were successfully enabled. */
  successful?: EnableFastSnapshotRestoreSuccessItem[];
  /** Information about the snapshots for which fast snapshot restores could not be enabled. */
  unsuccessful?: EnableFastSnapshotRestoreErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableFastSnapshotRestoresResultSchema: Schema<EnableFastSnapshotRestoresResult> =
  s.object<EnableFastSnapshotRestoresResult>(
    {
      successful: s.optional(s.array(s.lazy(() => enableFastSnapshotRestoreSuccessItemSchema))),
      unsuccessful: s.optional(s.array(s.lazy(() => enableFastSnapshotRestoreErrorItemSchema))),
      _keysMap: {
        successful: "Successful",
        unsuccessful: "Unsuccessful",
      },
    },
    { additionalProperties: s.json() },
  );
