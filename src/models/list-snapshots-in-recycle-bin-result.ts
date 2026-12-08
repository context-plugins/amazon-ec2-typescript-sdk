import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snapshotRecycleBinInfoSchema, type SnapshotRecycleBinInfo } from "./snapshot-recycle-bin-info.js";

export type ListSnapshotsInRecycleBinResult = {
  /** Information about the snapshots. */
  snapshots?: SnapshotRecycleBinInfo[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSnapshotsInRecycleBinResultSchema: Schema<ListSnapshotsInRecycleBinResult> =
  s.object<ListSnapshotsInRecycleBinResult>(
    {
      snapshots: s.optional(s.array(s.lazy(() => snapshotRecycleBinInfoSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        snapshots: "Snapshots",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
