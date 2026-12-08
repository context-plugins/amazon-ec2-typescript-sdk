import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceSpecification = {
  /** The instance to specify which volumes should be snapshotted. */
  instanceId: string;
  /** Excludes the root volume from being snapshotted. */
  excludeBootVolume?: boolean;
  /**
   * The IDs of the data (non-root) volumes to exclude from the multi-volume snapshot set. If you
   * specify the ID of the root volume, the request fails. To exclude the root volume, use
   * ExcludeBootVolume. You can specify up to 40 volume IDs per request.
   */
  excludeDataVolumeIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSpecificationSchema: Schema<InstanceSpecification> = s.object<InstanceSpecification>(
  {
    instanceId: s.string(),
    excludeBootVolume: s.optional(s.boolean()),
    excludeDataVolumeIds: s.optional(s.array(s.string())),
    _keysMap: {
      instanceId: "InstanceId",
      excludeBootVolume: "ExcludeBootVolume",
      excludeDataVolumeIds: "ExcludeDataVolumeIds",
    },
  },
  { additionalProperties: s.json() },
);
