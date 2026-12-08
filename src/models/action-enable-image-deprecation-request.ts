import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableImageDeprecationRequest = {
  /** @default "EnableImageDeprecation" */
  action?: "EnableImageDeprecation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the AMI. */
  imageId: string;
  /**
   * The date and time to deprecate the AMI, in UTC, in the following format: YYYY-MM-DDTHH:MM:SSZ.
   * If you specify a value for seconds, Amazon EC2 rounds the seconds to the nearest minute. You
   * can’t specify a date in the past. The upper limit for DeprecateAt is 10 years from now, except
   * for public AMIs, where the upper limit is 2 years from the creation date.
   */
  deprecateAt: Date;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableImageDeprecationRequestSchema: Schema<ActionEnableImageDeprecationRequest> =
  s.object<ActionEnableImageDeprecationRequest>(
    {
      action: s.defaulted(s.literal("EnableImageDeprecation"), "EnableImageDeprecation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageId: s.string(),
      deprecateAt: s.dateTime(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageId: "ImageId",
        deprecateAt: "DeprecateAt",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
