import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeFastSnapshotRestoreSuccessItemSchema,
  type DescribeFastSnapshotRestoreSuccessItem,
} from "./describe-fast-snapshot-restore-success-item.js";

export type DescribeFastSnapshotRestoresResult = {
  /** Information about the state of fast snapshot restores. */
  fastSnapshotRestores?: DescribeFastSnapshotRestoreSuccessItem[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFastSnapshotRestoresResultSchema: Schema<DescribeFastSnapshotRestoresResult> =
  s.object<DescribeFastSnapshotRestoresResult>(
    {
      fastSnapshotRestores: s.optional(s.array(s.lazy(() => describeFastSnapshotRestoreSuccessItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fastSnapshotRestores: "FastSnapshotRestores",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
