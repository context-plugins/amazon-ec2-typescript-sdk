import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verifiedAccessInstanceLoggingConfigurationSchema,
  type VerifiedAccessInstanceLoggingConfiguration,
} from "./verified-access-instance-logging-configuration.js";

export type DescribeVerifiedAccessInstanceLoggingConfigurationsResult = {
  /** The logging configuration for the Verified Access instances. */
  loggingConfigurations?: VerifiedAccessInstanceLoggingConfiguration[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVerifiedAccessInstanceLoggingConfigurationsResultSchema: Schema<DescribeVerifiedAccessInstanceLoggingConfigurationsResult> =
  s.object<DescribeVerifiedAccessInstanceLoggingConfigurationsResult>(
    {
      loggingConfigurations: s.optional(
        s.array(s.lazy(() => verifiedAccessInstanceLoggingConfigurationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        loggingConfigurations: "LoggingConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
