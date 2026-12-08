import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lockedSnapshotsInfoSchema, type LockedSnapshotsInfo } from "./locked-snapshots-info.js";

export type DescribeLockedSnapshotsResult = {
  /** Information about the snapshots. */
  snapshots?: LockedSnapshotsInfo[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLockedSnapshotsResultSchema: Schema<DescribeLockedSnapshotsResult> =
  s.object<DescribeLockedSnapshotsResult>(
    {
      snapshots: s.optional(s.array(s.lazy(() => lockedSnapshotsInfoSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        snapshots: "Snapshots",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
