import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeTypeVariantOmebjySchema, type VolumeTypeVariantOmebjy } from "./volume-type-variant-omebjy.js";

export type ActionModifyVolumeRequest = {
  /** @default "ModifyVolume" */
  action?: "ModifyVolume";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the volume. */
  volumeId: string;
  /**
   * The target size of the volume, in GiB. The target volume size must be greater than or equal to
   * the existing size of the volume. The following are the supported volumes sizes for each volume
   * type: gp2: 1 - 16,384 GiB gp3: 1 - 65,536 GiB io1: 4 - 16,384 GiB io2: 4 - 65,536 GiB st1 and
   * sc1: 125 - 16,384 GiB standard: 1 - 1024 GiB Default: The existing size is retained.
   */
  size?: number;
  /**
   * The target EBS volume type of the volume. For more information, see Amazon EBS volume types in
   * the Amazon EBS User Guide. Default: The existing type is retained.
   */
  volumeType?: VolumeTypeVariantOmebjy;
  /**
   * The target IOPS rate of the volume. This parameter is valid only for gp3, io1, and io2 volumes.
   * The following are the supported values for each volume type: gp3: 3,000 - 80,000 IOPS io1: 100
   * - 64,000 IOPS io2: 100 - 256,000 IOPS Instances built on the Nitro System can support up to
   * 256,000 IOPS. Other instances can support up to 32,000 IOPS. Default: The existing value is
   * retained if you keep the same volume type. If you change the volume type to io1, io2, or gp3,
   * the default is 3,000.
   */
  iops?: number;
  /**
   * The target throughput of the volume, in MiB/s. This parameter is valid only for gp3 volumes.
   * The maximum value is 2,000. Default: The existing value is retained if the source and target
   * volume type is gp3. Otherwise, the default value is 125. Valid Range: Minimum value of 125.
   * Maximum value of 2,000.
   */
  throughput?: number;
  /**
   * Specifies whether to enable Amazon EBS Multi-Attach. If you enable Multi-Attach, you can attach
   * the volume to up to 16 Nitro-based instances in the same Availability Zone. This parameter is
   * supported with io1 and io2 volumes only. For more information, see Amazon EBS Multi-Attach in
   * the Amazon EBS User Guide.
   */
  multiAttachEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVolumeRequestSchema: Schema<ActionModifyVolumeRequest> =
  s.object<ActionModifyVolumeRequest>(
    {
      action: s.defaulted(s.literal("ModifyVolume"), "ModifyVolume"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      volumeId: s.string(),
      size: s.optional(s.int()),
      volumeType: s.optional(s.lazy(() => volumeTypeVariantOmebjySchema)),
      iops: s.optional(s.int()),
      throughput: s.optional(s.int()),
      multiAttachEnabled: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        volumeId: "VolumeId",
        size: "Size",
        volumeType: "VolumeType",
        iops: "Iops",
        throughput: "Throughput",
        multiAttachEnabled: "MultiAttachEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
