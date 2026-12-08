import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestoreVolumeFromRecycleBinRequest = {
  /** The ID of the volume to restore. */
  volumeId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreVolumeFromRecycleBinRequestSchema: Schema<RestoreVolumeFromRecycleBinRequest> =
  s.object<RestoreVolumeFromRecycleBinRequest>(
    {
      volumeId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        volumeId: "VolumeId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
