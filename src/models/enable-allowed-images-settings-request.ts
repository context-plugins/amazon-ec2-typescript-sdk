import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowedImagesSettingsStateEnabledSchema,
  type AllowedImagesSettingsStateEnabled,
} from "./allowed-images-settings-state-enabled.js";

export type EnableAllowedImagesSettingsRequest = {
  /**
   * Specify enabled to apply the image criteria specified by the Allowed AMIs settings. Specify
   * audit-mode so that you can check which AMIs will be allowed or not allowed by the image
   * criteria.
   */
  allowedImagesSettingsState: AllowedImagesSettingsStateEnabled;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableAllowedImagesSettingsRequestSchema: Schema<EnableAllowedImagesSettingsRequest> =
  s.object<EnableAllowedImagesSettingsRequest>(
    {
      allowedImagesSettingsState: allowedImagesSettingsStateEnabledSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        allowedImagesSettingsState: "AllowedImagesSettingsState",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
