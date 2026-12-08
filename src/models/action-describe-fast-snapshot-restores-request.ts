import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeFastSnapshotRestoresRequest = {
  /** @default "DescribeFastSnapshotRestores" */
  action?: "DescribeFastSnapshotRestores";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The filters. The possible values are: availability-zone: The Availability Zone of the snapshot.
   * For example, us-east-2a. availability-zone-id: The ID of the Availability Zone of the snapshot.
   * For example, use2-az1. owner-id: The ID of the Amazon Web Services account that enabled fast
   * snapshot restore on the snapshot. snapshot-id: The ID of the snapshot. state: The state of fast
   * snapshot restores for the snapshot (enabling | optimizing | enabled | disabling | disabled).
   */
  filters?: Filter[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeFastSnapshotRestoresRequestSchema: Schema<ActionDescribeFastSnapshotRestoresRequest> =
  s.object<ActionDescribeFastSnapshotRestoresRequest>(
    {
      action: s.defaulted(s.literal("DescribeFastSnapshotRestores"), "DescribeFastSnapshotRestores"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
