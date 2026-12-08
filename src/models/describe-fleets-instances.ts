import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeVariantZyktkeSchema,
  type InstanceTypeVariantZyktke,
} from "./instance-type-variant-zyktke.js";
import {
  launchTemplateAndOverridesResponseSchema,
  type LaunchTemplateAndOverridesResponse,
} from "./launch-template-and-overrides-response.js";
import { lifecycleVariantNealkjSchema, type LifecycleVariantNealkj } from "./lifecycle-variant-nealkj.js";
import {
  platformAmazonElasticComputeCloudFleetApiSchema,
  type PlatformAmazonElasticComputeCloudFleetApi,
} from "./platform-amazon-elastic-compute-cloud-fleet-api.js";

export type DescribeFleetsInstances = {
  launchTemplateAndOverrides?: LaunchTemplateAndOverridesResponse;
  /**
   * Indicates if the instance that was launched is a Spot, On-Demand, Capacity Block for ML, or
   * interruptible Capacity Reservation instance.
   */
  lifecycle?: LifecycleVariantNealkj;
  /** The IDs of the instances. */
  instanceIds?: string[];
  /** The instance type. */
  instanceType?: InstanceTypeVariantZyktke;
  /** The value is windows for Windows instances in an EC2 Fleet. Otherwise, the value is blank. */
  platform?: PlatformAmazonElasticComputeCloudFleetApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetsInstancesSchema: Schema<DescribeFleetsInstances> =
  s.object<DescribeFleetsInstances>(
    {
      launchTemplateAndOverrides: s.optional(s.lazy(() => launchTemplateAndOverridesResponseSchema)),
      lifecycle: s.optional(s.lazy(() => lifecycleVariantNealkjSchema)),
      instanceIds: s.optional(s.array(s.string())),
      instanceType: s.optional(s.lazy(() => instanceTypeVariantZyktkeSchema)),
      platform: s.optional(s.lazy(() => platformAmazonElasticComputeCloudFleetApiSchema)),
      _keysMap: {
        launchTemplateAndOverrides: "LaunchTemplateAndOverrides",
        lifecycle: "Lifecycle",
        instanceIds: "InstanceIds",
        instanceType: "InstanceType",
        platform: "Platform",
      },
    },
    { additionalProperties: s.json() },
  );
