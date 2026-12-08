import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snapshotInfoSchema, type SnapshotInfo } from "./snapshot-info.js";

export type CreateSnapshotsResult = {
  /** List of snapshots. */
  snapshots?: SnapshotInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSnapshotsResultSchema: Schema<CreateSnapshotsResult> = s.object<CreateSnapshotsResult>(
  {
    snapshots: s.optional(s.array(s.lazy(() => snapshotInfoSchema))),
    _keysMap: {
      snapshots: "Snapshots",
    },
  },
  { additionalProperties: s.json() },
);
