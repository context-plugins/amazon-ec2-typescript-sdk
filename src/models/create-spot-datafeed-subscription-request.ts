import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSpotDatafeedSubscriptionRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The name of the Amazon S3 bucket in which to store the Spot Instance data feed. For more
   * information about bucket names, see Bucket naming rules in the Amazon S3 User Guide.
   */
  bucket: string;
  /** The prefix for the data feed file names. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSpotDatafeedSubscriptionRequestSchema: Schema<CreateSpotDatafeedSubscriptionRequest> =
  s.object<CreateSpotDatafeedSubscriptionRequest>(
    {
      dryRun: s.optional(s.boolean()),
      bucket: s.string(),
      prefix: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        bucket: "Bucket",
        prefix: "Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
