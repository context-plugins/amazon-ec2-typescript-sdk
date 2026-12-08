import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerDataExportResponseSchema,
  type CapacityManagerDataExportResponse,
} from "./capacity-manager-data-export-response.js";

export type DescribeCapacityManagerDataExportsResult = {
  /**
   * Information about the data export configurations, including export settings, delivery status,
   * and recent activity.
   */
  capacityManagerDataExports?: CapacityManagerDataExportResponse[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityManagerDataExportsResultSchema: Schema<DescribeCapacityManagerDataExportsResult> =
  s.object<DescribeCapacityManagerDataExportsResult>(
    {
      capacityManagerDataExports: s.optional(s.array(s.lazy(() => capacityManagerDataExportResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityManagerDataExports: "CapacityManagerDataExports",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
