import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachVolumeRequest = {
  /** The device name (for example, /dev/sdh or xvdh). */
  device: string;
  /** The ID of the instance. */
  instanceId: string;
  /**
   * The ID of the EBS volume. The volume and instance must be within the same Availability Zone.
   */
  volumeId: string;
  /**
   * The index of the EBS card. Some instance types support multiple EBS cards. The default EBS card
   * index is 0.
   */
  ebsCardIndex?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachVolumeRequestSchema: Schema<AttachVolumeRequest> = s.object<AttachVolumeRequest>(
  {
    device: s.string(),
    instanceId: s.string(),
    volumeId: s.string(),
    ebsCardIndex: s.optional(s.int()),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      device: "Device",
      instanceId: "InstanceId",
      volumeId: "VolumeId",
      ebsCardIndex: "EbsCardIndex",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
