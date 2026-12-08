import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snapshotSchema, type Snapshot } from "./snapshot.js";

export type DescribeSnapshotsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the snapshots. */
  snapshots?: Snapshot[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSnapshotsResultSchema: Schema<DescribeSnapshotsResult> =
  s.object<DescribeSnapshotsResult>(
    {
      nextToken: s.optional(s.string()),
      snapshots: s.optional(s.array(s.lazy(() => snapshotSchema))),
      _keysMap: {
        nextToken: "NextToken",
        snapshots: "Snapshots",
      },
    },
    { additionalProperties: s.json() },
  );
