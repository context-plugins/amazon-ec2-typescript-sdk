import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisableFastSnapshotRestoresRequest = {
  /** @default "DisableFastSnapshotRestores" */
  action?: "DisableFastSnapshotRestores";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * One or more Availability Zones. For example, us-east-2a. Either AvailabilityZone or
   * AvailabilityZoneId must be specified in the request, but not both.
   */
  availabilityZones?: string[];
  /**
   * One or more Availability Zone IDs. For example, use2-az1. Either AvailabilityZone or
   * AvailabilityZoneId must be specified in the request, but not both.
   */
  availabilityZoneIds?: string[];
  /** The IDs of one or more snapshots. For example, snap-1234567890abcdef0. */
  sourceSnapshotIds: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisableFastSnapshotRestoresRequestSchema: Schema<ActionDisableFastSnapshotRestoresRequest> =
  s.object<ActionDisableFastSnapshotRestoresRequest>(
    {
      action: s.defaulted(s.literal("DisableFastSnapshotRestores"), "DisableFastSnapshotRestores"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      availabilityZones: s.optional(s.array(s.string())),
      availabilityZoneIds: s.optional(s.array(s.string())),
      sourceSnapshotIds: s.array(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityZones: "AvailabilityZones",
        availabilityZoneIds: "AvailabilityZoneIds",
        sourceSnapshotIds: "SourceSnapshotIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
