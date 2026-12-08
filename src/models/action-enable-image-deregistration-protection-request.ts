import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableImageDeregistrationProtectionRequest = {
  /** @default "EnableImageDeregistrationProtection" */
  action?: "EnableImageDeregistrationProtection";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the AMI. */
  imageId: string;
  /**
   * If true, enforces deregistration protection for 24 hours after deregistration protection is
   * disabled.
   */
  withCooldown?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableImageDeregistrationProtectionRequestSchema: Schema<ActionEnableImageDeregistrationProtectionRequest> =
  s.object<ActionEnableImageDeregistrationProtectionRequest>(
    {
      action: s.defaulted(
        s.literal("EnableImageDeregistrationProtection"),
        "EnableImageDeregistrationProtection",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageId: s.string(),
      withCooldown: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageId: "ImageId",
        withCooldown: "WithCooldown",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
