import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateSpotDatafeedSubscriptionRequest = {
  /** @default "CreateSpotDatafeedSubscription" */
  action?: "CreateSpotDatafeedSubscription";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionCreateSpotDatafeedSubscriptionRequestSchema: Schema<ActionCreateSpotDatafeedSubscriptionRequest> =
  s.object<ActionCreateSpotDatafeedSubscriptionRequest>(
    {
      action: s.defaulted(s.literal("CreateSpotDatafeedSubscription"), "CreateSpotDatafeedSubscription"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      bucket: s.string(),
      prefix: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        bucket: "Bucket",
        prefix: "Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
