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
  resourceTypeDisableFastLaunchResultSchema,
  type ResourceTypeDisableFastLaunchResult,
} from "./resource-type-disable-fast-launch-result.js";
import { stateEnablingSchema, type StateEnabling } from "./state-enabling.js";

export type DisableFastLaunchResult = {
  /** The ID of the image for which Windows fast launch was disabled. */
  imageId?: string;
  /**
   * The pre-provisioning resource type that must be cleaned after turning off Windows fast launch
   * for the Windows AMI. Supported values include: snapshot.
   */
  resourceType?: ResourceTypeDisableFastLaunchResult;
  snapshotConfiguration?: FastLaunchSnapshotConfigurationResponse;
  launchTemplate?: FastLaunchLaunchTemplateSpecificationResponse;
  /**
   * The maximum number of instances that Amazon EC2 can launch at the same time to create
   * pre-provisioned snapshots for Windows fast launch.
   */
  maxParallelLaunches?: number;
  /** The owner of the Windows AMI for which Windows fast launch was disabled. */
  ownerId?: string;
  /** The current state of Windows fast launch for the specified Windows AMI. */
  state?: StateEnabling;
  /** The reason that the state changed for Windows fast launch for the Windows AMI. */
  stateTransitionReason?: string;
  /** The time that the state changed for Windows fast launch for the Windows AMI. */
  stateTransitionTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableFastLaunchResultSchema: Schema<DisableFastLaunchResult> =
  s.object<DisableFastLaunchResult>(
    {
      imageId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeDisableFastLaunchResultSchema)),
      snapshotConfiguration: s.optional(s.lazy(() => fastLaunchSnapshotConfigurationResponseSchema)),
      launchTemplate: s.optional(s.lazy(() => fastLaunchLaunchTemplateSpecificationResponseSchema)),
      maxParallelLaunches: s.optional(s.int()),
      ownerId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateEnablingSchema)),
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
