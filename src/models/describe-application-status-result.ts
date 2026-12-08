import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationStatusesResponseTypeSchema,
  type ApplicationStatusesResponseType,
} from "./application-statuses-response-type.js";

export type DescribeApplicationStatusResult = {
  applicationStatuses?: ApplicationStatusesResponseType;
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicationStatusResultSchema: Schema<DescribeApplicationStatusResult> =
  s.object<DescribeApplicationStatusResult>(
    {
      applicationStatuses: s.optional(s.lazy(() => applicationStatusesResponseTypeSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applicationStatuses: "ApplicationStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
