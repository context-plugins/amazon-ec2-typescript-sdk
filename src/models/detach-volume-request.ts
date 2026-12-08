import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachVolumeRequest = {
  /** The device name. */
  device?: string;
  /**
   * Forces detachment if the previous detachment attempt did not occur cleanly (for example,
   * logging into an instance, unmounting the volume, and detaching normally). This option can lead
   * to data loss or a corrupted file system. Use this option only as a last resort to detach a
   * volume from a failed instance. The instance won't have an opportunity to flush file system
   * caches or file system metadata. If you use this option, you must perform file system check and
   * repair procedures.
   */
  force?: boolean;
  /**
   * The ID of the instance. If you are detaching a Multi-Attach enabled volume, you must specify an
   * instance ID.
   */
  instanceId?: string;
  /** The ID of the volume. */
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

export const detachVolumeRequestSchema: Schema<DetachVolumeRequest> = s.object<DetachVolumeRequest>(
  {
    device: s.optional(s.string()),
    force: s.optional(s.boolean()),
    instanceId: s.optional(s.string()),
    volumeId: s.string(),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      device: "Device",
      force: "Force",
      instanceId: "InstanceId",
      volumeId: "VolumeId",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
