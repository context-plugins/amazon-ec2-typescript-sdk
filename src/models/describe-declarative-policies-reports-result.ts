import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  declarativePoliciesReportSchema,
  type DeclarativePoliciesReport,
} from "./declarative-policies-report.js";

export type DescribeDeclarativePoliciesReportsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The report metadata. */
  reports?: DeclarativePoliciesReport[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeclarativePoliciesReportsResultSchema: Schema<DescribeDeclarativePoliciesReportsResult> =
  s.object<DescribeDeclarativePoliciesReportsResult>(
    {
      nextToken: s.optional(s.string()),
      reports: s.optional(s.array(s.lazy(() => declarativePoliciesReportSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reports: "Reports",
      },
    },
    { additionalProperties: s.json() },
  );
