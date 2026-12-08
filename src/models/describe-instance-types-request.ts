import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  instanceTypeVariantBbizvlSchema,
  type InstanceTypeVariantBbizvl,
} from "./instance-type-variant-bbizvl.js";

export type DescribeInstanceTypesRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The instance types. */
  instanceTypes?: InstanceTypeVariantBbizvl[];
  /**
   * One or more filters. Filter names and values are case-sensitive. auto-recovery-supported -
   * Indicates whether Amazon CloudWatch action based recovery is supported (true | false).
   * bare-metal - Indicates whether it is a bare metal instance type (true | false).
   * burstable-performance-supported - Indicates whether the instance type is a burstable
   * performance T instance type (true | false). current-generation - Indicates whether this
   * instance type is the latest generation instance type of an instance family (true | false).
   * dedicated-hosts-supported - Indicates whether the instance type supports Dedic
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
   * If true, the response includes instance types that are not supported in the current Region, in
   * addition to the supported types. Default: false.
   */
  includeUnsupportedInRegion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceTypesRequestSchema: Schema<DescribeInstanceTypesRequest> =
  s.object<DescribeInstanceTypesRequest>(
    {
      dryRun: s.optional(s.boolean()),
      instanceTypes: s.optional(s.array(s.lazy(() => instanceTypeVariantBbizvlSchema))),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      includeUnsupportedInRegion: s.optional(s.boolean()),
      _keysMap: {
        dryRun: "DryRun",
        instanceTypes: "InstanceTypes",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        includeUnsupportedInRegion: "IncludeUnsupportedInRegion",
      },
    },
    { additionalProperties: s.json() },
  );
