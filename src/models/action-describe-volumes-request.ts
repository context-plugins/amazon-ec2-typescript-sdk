import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVolumesRequest = {
  /** @default "DescribeVolumes" */
  action?: "DescribeVolumes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The volume IDs. If not specified, then all volumes are included in the response. */
  volumeIds?: string[];
  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to true,
   * the output includes resources that are managed by Amazon Web Services services, even if managed
   * resource visibility is set to hidden.
   */
  includeManagedResources?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. attachment.attach-time - The time stamp when the attachment initiated.
   * attachment.delete-on-termination - Whether the volume is deleted on instance termination.
   * attachment.device - The device name specified in the block device mapping (for example,
   * /dev/sda1). attachment.instance-id - The ID of the instance the volume is attached to.
   * attachment.status - The attachment state (attaching | attached | detaching). availability-zone
   * - The Availability Zone in which the volume was created. availability-zone-id - The ID of the
   * Availability Zone in which the volume was created. create-time
   */
  filters?: Filter[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVolumesRequestSchema: Schema<ActionDescribeVolumesRequest> =
  s.object<ActionDescribeVolumesRequest>(
    {
      action: s.defaulted(s.literal("DescribeVolumes"), "DescribeVolumes"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      volumeIds: s.optional(s.array(s.string())),
      includeManagedResources: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        volumeIds: "VolumeIds",
        includeManagedResources: "IncludeManagedResources",
        dryRun: "DryRun",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
