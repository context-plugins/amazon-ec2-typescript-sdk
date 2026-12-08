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

export type CreateFleetInstance = {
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
  /**
   * The ID of the Availability Zone in which the instance was launched. For example, use2-az1.
   * Supported only for fleets of type instant.
   */
  availabilityZoneId?: string;
  /**
   * The name of the Availability Zone in which the instance was launched. For example, us-east-2a.
   * Supported only for fleets of type instant.
   */
  availabilityZone?: string;
  /**
   * The ID of the subnet in which the instance was launched. Supported only for fleets of type
   * instant.
   */
  subnetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetInstanceSchema: Schema<CreateFleetInstance> = s.object<CreateFleetInstance>(
  {
    launchTemplateAndOverrides: s.optional(s.lazy(() => launchTemplateAndOverridesResponseSchema)),
    lifecycle: s.optional(s.lazy(() => lifecycleVariantNealkjSchema)),
    instanceIds: s.optional(s.array(s.string())),
    instanceType: s.optional(s.lazy(() => instanceTypeVariantZyktkeSchema)),
    platform: s.optional(s.lazy(() => platformAmazonElasticComputeCloudFleetApiSchema)),
    availabilityZoneId: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    _keysMap: {
      launchTemplateAndOverrides: "LaunchTemplateAndOverrides",
      lifecycle: "Lifecycle",
      instanceIds: "InstanceIds",
      instanceType: "InstanceType",
      platform: "Platform",
      availabilityZoneId: "AvailabilityZoneId",
      availabilityZone: "AvailabilityZone",
      subnetId: "SubnetId",
    },
  },
  { additionalProperties: s.json() },
);
