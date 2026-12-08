import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fastLaunchLaunchTemplateSpecificationResponseSchema,
  type FastLaunchLaunchTemplateSpecificationResponse,
} from "./fast-launch-launch-template-specification-response.js";
import {
  fastLaunchSnapshotConfigurationResponseSchema,
  type FastLaunchSnapshotConfigurationResponse,
} from "./fast-launch-snapshot-configuration-response.js";
import {
  resourceTypeEnableFastLaunchResultSchema,
  type ResourceTypeEnableFastLaunchResult,
} from "./resource-type-enable-fast-launch-result.js";
import {
  stateEnableFastLaunchResultSchema,
  type StateEnableFastLaunchResult,
} from "./state-enable-fast-launch-result.js";

export type EnableFastLaunchResult = {
  /** The image ID that identifies the AMI for which Windows fast launch was enabled. */
  imageId?: string;
  /** The type of resource that was defined for pre-provisioning the AMI for Windows fast launch. */
  resourceType?: ResourceTypeEnableFastLaunchResult;
  snapshotConfiguration?: FastLaunchSnapshotConfigurationResponse;
  launchTemplate?: FastLaunchLaunchTemplateSpecificationResponse;
  /**
   * The maximum number of instances that Amazon EC2 can launch at the same time to create
   * pre-provisioned snapshots for Windows fast launch.
   */
  maxParallelLaunches?: number;
  /** The owner ID for the AMI for which Windows fast launch was enabled. */
  ownerId?: string;
  /** The current state of Windows fast launch for the specified AMI. */
  state?: StateEnableFastLaunchResult;
  /** The reason that the state changed for Windows fast launch for the AMI. */
  stateTransitionReason?: string;
  /** The time that the state changed for Windows fast launch for the AMI. */
  stateTransitionTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableFastLaunchResultSchema: Schema<EnableFastLaunchResult> = s.object<EnableFastLaunchResult>(
  {
    imageId: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeEnableFastLaunchResultSchema)),
    snapshotConfiguration: s.optional(s.lazy(() => fastLaunchSnapshotConfigurationResponseSchema)),
    launchTemplate: s.optional(s.lazy(() => fastLaunchLaunchTemplateSpecificationResponseSchema)),
    maxParallelLaunches: s.optional(s.int()),
    ownerId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateEnableFastLaunchResultSchema)),
    stateTransitionReason: s.optional(s.string()),
    stateTransitionTime: s.optional(s.dateTime()),
    _keysMap: {
      imageId: "ImageId",
      resourceType: "ResourceType",
      snapshotConfiguration: "SnapshotConfiguration",
      launchTemplate: "LaunchTemplate",
      maxParallelLaunches: "MaxParallelLaunches",
      ownerId: "OwnerId",
      state: "State",
      stateTransitionReason: "StateTransitionReason",
      stateTransitionTime: "StateTransitionTime",
    },
  },
  { additionalProperties: s.json() },
);
