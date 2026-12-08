import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationStatusCheckResponseObjectSchema,
  type ApplicationStatusCheckResponseObject,
} from "./application-status-check-response-object.js";

export type DescribeApplicationStatusChecksResult = {
  /** Information about the application status checks. */
  applicationStatusChecks?: ApplicationStatusCheckResponseObject[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicationStatusChecksResultSchema: Schema<DescribeApplicationStatusChecksResult> =
  s.object<DescribeApplicationStatusChecksResult>(
    {
      applicationStatusChecks: s.optional(s.array(s.lazy(() => applicationStatusCheckResponseObjectSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        applicationStatusChecks: "ApplicationStatusChecks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
