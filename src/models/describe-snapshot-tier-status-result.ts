import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snapshotTierStatusSchema, type SnapshotTierStatus } from "./snapshot-tier-status.js";

export type DescribeSnapshotTierStatusResult = {
  /** Information about the snapshot's storage tier. */
  snapshotTierStatuses?: SnapshotTierStatus[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSnapshotTierStatusResultSchema: Schema<DescribeSnapshotTierStatusResult> =
  s.object<DescribeSnapshotTierStatusResult>(
    {
      snapshotTierStatuses: s.optional(s.array(s.lazy(() => snapshotTierStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        snapshotTierStatuses: "SnapshotTierStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
