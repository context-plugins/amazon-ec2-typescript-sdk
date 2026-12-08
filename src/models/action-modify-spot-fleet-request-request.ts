import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  excessCapacityTerminationPolicyVariantDnxhevSchema,
  type ExcessCapacityTerminationPolicyVariantDnxhev,
} from "./excess-capacity-termination-policy-variant-dnxhev.js";
import { launchTemplateConfigSchema, type LaunchTemplateConfig } from "./launch-template-config.js";

export type ActionModifySpotFleetRequestRequest = {
  /** @default "ModifySpotFleetRequest" */
  action?: "ModifySpotFleetRequest";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The launch template and overrides. You can only use this parameter if you specified a launch
   * template (LaunchTemplateConfigs) in your Spot Fleet request. If you specified
   * LaunchSpecifications in your Spot Fleet request, then omit this parameter.
   */
  launchTemplateConfigs?: LaunchTemplateConfig[];
  /** The number of On-Demand Instances in the fleet. */
  onDemandTargetCapacity?: number;
  /** Reserved. */
  context?: string;
  /** The ID of the Spot Fleet request. */
  spotFleetRequestId: string;
  /** The size of the fleet. */
  targetCapacity?: number;
  /**
   * Indicates whether running instances should be terminated if the target capacity of the Spot
   * Fleet request is decreased below the current size of the Spot Fleet. Supported only for fleets
   * of type maintain.
   */
  excessCapacityTerminationPolicy?: ExcessCapacityTerminationPolicyVariantDnxhev;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifySpotFleetRequestRequestSchema: Schema<ActionModifySpotFleetRequestRequest> =
  s.object<ActionModifySpotFleetRequestRequest>(
    {
      action: s.defaulted(s.literal("ModifySpotFleetRequest"), "ModifySpotFleetRequest"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      launchTemplateConfigs: s.optional(s.array(s.lazy(() => launchTemplateConfigSchema))),
      onDemandTargetCapacity: s.optional(s.int()),
      context: s.optional(s.string()),
      spotFleetRequestId: s.string(),
      targetCapacity: s.optional(s.int()),
      excessCapacityTerminationPolicy: s.optional(
        s.lazy(() => excessCapacityTerminationPolicyVariantDnxhevSchema),
      ),
      _keysMap: {
        action: "Action",
        version: "Version",
        launchTemplateConfigs: "LaunchTemplateConfigs",
        onDemandTargetCapacity: "OnDemandTargetCapacity",
        context: "Context",
        spotFleetRequestId: "SpotFleetRequestId",
        targetCapacity: "TargetCapacity",
        excessCapacityTerminationPolicy: "ExcessCapacityTerminationPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
