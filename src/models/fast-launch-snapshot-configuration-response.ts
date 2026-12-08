import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FastLaunchSnapshotConfigurationResponse = {
  /**
   * The number of pre-provisioned snapshots requested to keep on hand for a Windows fast launch
   * enabled AMI.
   */
  targetResourceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fastLaunchSnapshotConfigurationResponseSchema: Schema<FastLaunchSnapshotConfigurationResponse> =
  s.object<FastLaunchSnapshotConfigurationResponse>(
    {
      targetResourceCount: s.optional(s.int()),
      _keysMap: {
        targetResourceCount: "TargetResourceCount",
      },
    },
    { additionalProperties: s.json() },
  );
