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
  resourceTypeDescribeFastLaunchImagesSuccessItemSchema,
  type ResourceTypeDescribeFastLaunchImagesSuccessItem,
} from "./resource-type-describe-fast-launch-images-success-item.js";
import { stateEnablingSchema, type StateEnabling } from "./state-enabling.js";

export type DescribeFastLaunchImagesSuccessItem = {
  /** The image ID that identifies the Windows fast launch enabled image. */
  imageId?: string;
  /**
   * The resource type that Amazon EC2 uses for pre-provisioning the Windows AMI. Supported values
   * include: snapshot.
   */
  resourceType?: ResourceTypeDescribeFastLaunchImagesSuccessItem;
  snapshotConfiguration?: FastLaunchSnapshotConfigurationResponse;
  launchTemplate?: FastLaunchLaunchTemplateSpecificationResponse;
  /**
   * The maximum number of instances that Amazon EC2 can launch at the same time to create
   * pre-provisioned snapshots for Windows fast launch.
   */
  maxParallelLaunches?: number;
  /** The owner ID for the Windows fast launch enabled AMI. */
  ownerId?: string;
  /** The current state of Windows fast launch for the specified Windows AMI. */
  state?: StateEnabling;
  /** The reason that Windows fast launch for the AMI changed to the current state. */
  stateTransitionReason?: string;
  /** The time that Windows fast launch for the AMI changed to the current state. */
  stateTransitionTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFastLaunchImagesSuccessItemSchema: Schema<DescribeFastLaunchImagesSuccessItem> =
  s.object<DescribeFastLaunchImagesSuccessItem>(
    {
      imageId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeDescribeFastLaunchImagesSuccessItemSchema)),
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
