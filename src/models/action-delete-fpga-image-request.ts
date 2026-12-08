import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteFpgaImageRequest = {
  /** @default "DeleteFpgaImage" */
  action?: "DeleteFpgaImage";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the AFI. */
  fpgaImageId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteFpgaImageRequestSchema: Schema<ActionDeleteFpgaImageRequest> =
  s.object<ActionDeleteFpgaImageRequest>(
    {
      action: s.defaulted(s.literal("DeleteFpgaImage"), "DeleteFpgaImage"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      fpgaImageId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        fpgaImageId: "FpgaImageId",
      },
    },
    { additionalProperties: s.json() },
  );
