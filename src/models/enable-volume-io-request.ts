import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableVolumeIoRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the volume. */
  volumeId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableVolumeIoRequestSchema: Schema<EnableVolumeIoRequest> = s.object<EnableVolumeIoRequest>(
  {
    dryRun: s.optional(s.boolean()),
    volumeId: s.string(),
    _keysMap: {
      dryRun: "DryRun",
      volumeId: "VolumeId",
    },
  },
  { additionalProperties: s.json() },
);
