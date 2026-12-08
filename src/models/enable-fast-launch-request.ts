import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fastLaunchLaunchTemplateSpecificationRequestSchema,
  type FastLaunchLaunchTemplateSpecificationRequest,
} from "./fast-launch-launch-template-specification-request.js";
import {
  fastLaunchSnapshotConfigurationRequestSchema,
  type FastLaunchSnapshotConfigurationRequest,
} from "./fast-launch-snapshot-configuration-request.js";

export type EnableFastLaunchRequest = {
  /** Specify the ID of the image for which to enable Windows fast launch. */
  imageId: string;
  /**
   * The type of resource to use for pre-provisioning the AMI for Windows fast launch. Supported
   * values include: snapshot, which is the default value.
   */
  resourceType?: string;
  snapshotConfiguration?: FastLaunchSnapshotConfigurationRequest;
  launchTemplate?: FastLaunchLaunchTemplateSpecificationRequest;
  /**
   * The maximum number of instances that Amazon EC2 can launch at the same time to create
   * pre-provisioned snapshots for Windows fast launch. Value must be 6 or greater.
   */
  maxParallelLaunches?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableFastLaunchRequestSchema: Schema<EnableFastLaunchRequest> =
  s.object<EnableFastLaunchRequest>(
    {
      imageId: s.string(),
      resourceType: s.optional(s.string()),
      snapshotConfiguration: s.optional(s.lazy(() => fastLaunchSnapshotConfigurationRequestSchema)),
      launchTemplate: s.optional(s.lazy(() => fastLaunchLaunchTemplateSpecificationRequestSchema)),
      maxParallelLaunches: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        imageId: "ImageId",
        resourceType: "ResourceType",
        snapshotConfiguration: "SnapshotConfiguration",
        launchTemplate: "LaunchTemplate",
        maxParallelLaunches: "MaxParallelLaunches",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
