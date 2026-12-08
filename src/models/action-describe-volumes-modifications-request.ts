import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVolumesModificationsRequest = {
  /** @default "DescribeVolumesModifications" */
  action?: "DescribeVolumesModifications";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the volumes. */
  volumeIds?: string[];
  /**
   * The filters. modification-state - The current modification state (modifying | optimizing |
   * completed | failed). original-iops - The original IOPS rate of the volume. original-size - The
   * original size of the volume, in GiB. original-volume-type - The original volume type of the
   * volume (standard | io1 | io2 | gp2 | sc1 | st1). originalMultiAttachEnabled - Indicates whether
   * Multi-Attach support was enabled (true | false). start-time - The modification start time.
   * target-iops - The target IOPS rate of the volume. target-size - The target size of the volume,
   * in GiB. target-volume-type - The target
   */
  filters?: Filter[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of results (up to a limit of 500) to be returned in a paginated request. For
   * more information, see Pagination.
   */
  maxResults?: number;
  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to true,
   * the output includes resources that are managed by Amazon Web Services services, even if managed
   * resource visibility is set to hidden.
   */
  includeManagedResources?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVolumesModificationsRequestSchema: Schema<ActionDescribeVolumesModificationsRequest> =
  s.object<ActionDescribeVolumesModificationsRequest>(
    {
      action: s.defaulted(s.literal("DescribeVolumesModifications"), "DescribeVolumesModifications"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      volumeIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      includeManagedResources: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        volumeIds: "VolumeIds",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        includeManagedResources: "IncludeManagedResources",
      },
    },
    { additionalProperties: s.json() },
  );
