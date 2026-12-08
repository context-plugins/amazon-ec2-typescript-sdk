import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  disableFastSnapshotRestoreErrorItemSchema,
  type DisableFastSnapshotRestoreErrorItem,
} from "./disable-fast-snapshot-restore-error-item.js";
import {
  disableFastSnapshotRestoreSuccessItemSchema,
  type DisableFastSnapshotRestoreSuccessItem,
} from "./disable-fast-snapshot-restore-success-item.js";

export type DisableFastSnapshotRestoresResult = {
  /**
   * Information about the snapshots for which fast snapshot restores were successfully disabled.
   */
  successful?: DisableFastSnapshotRestoreSuccessItem[];
  /** Information about the snapshots for which fast snapshot restores could not be disabled. */
  unsuccessful?: DisableFastSnapshotRestoreErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableFastSnapshotRestoresResultSchema: Schema<DisableFastSnapshotRestoresResult> =
  s.object<DisableFastSnapshotRestoresResult>(
    {
      successful: s.optional(s.array(s.lazy(() => disableFastSnapshotRestoreSuccessItemSchema))),
      unsuccessful: s.optional(s.array(s.lazy(() => disableFastSnapshotRestoreErrorItemSchema))),
      _keysMap: {
        successful: "Successful",
        unsuccessful: "Unsuccessful",
      },
    },
    { additionalProperties: s.json() },
  );
