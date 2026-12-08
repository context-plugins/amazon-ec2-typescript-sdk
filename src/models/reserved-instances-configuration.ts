import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeReservedInstancesConfigurationSchema,
  type InstanceTypeReservedInstancesConfiguration,
} from "./instance-type-reserved-instances-configuration.js";
import { scopeSchema, type Scope } from "./scope.js";

export type ReservedInstancesConfiguration = {
  /** The Availability Zone for the modified Reserved Instances. */
  availabilityZone?: string;
  /** The number of modified Reserved Instances. This is a required field for a request. */
  instanceCount?: number;
  /** The instance type for the modified Reserved Instances. */
  instanceType?: InstanceTypeReservedInstancesConfiguration;
  /** The network platform of the modified Reserved Instances. */
  platform?: string;
  /**
   * Whether the Reserved Instance is applied to instances in a Region or instances in a specific
   * Availability Zone.
   */
  scope?: Scope;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesConfigurationSchema: Schema<ReservedInstancesConfiguration> =
  s.object<ReservedInstancesConfiguration>(
    {
      availabilityZone: s.optional(s.string()),
      instanceCount: s.optional(s.int()),
      instanceType: s.optional(s.lazy(() => instanceTypeReservedInstancesConfigurationSchema)),
      platform: s.optional(s.string()),
      scope: s.optional(s.lazy(() => scopeSchema)),
      availabilityZoneId: s.optional(s.string()),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        instanceCount: "InstanceCount",
        instanceType: "InstanceType",
        platform: "Platform",
        scope: "Scope",
        availabilityZoneId: "AvailabilityZoneId",
      },
    },
    { additionalProperties: s.json() },
  );
