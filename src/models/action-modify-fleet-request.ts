import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  excessCapacityTerminationPolicySchema,
  type ExcessCapacityTerminationPolicy,
} from "./excess-capacity-termination-policy.js";
import {
  fleetLaunchTemplateConfigRequestSchema,
  type FleetLaunchTemplateConfigRequest,
} from "./fleet-launch-template-config-request.js";
import {
  targetCapacitySpecificationRequestSchema,
  type TargetCapacitySpecificationRequest,
} from "./target-capacity-specification-request.js";

export type ActionModifyFleetRequest = {
  /** @default "ModifyFleet" */
  action?: "ModifyFleet";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Indicates whether running instances should be terminated if the total target capacity of the
   * EC2 Fleet is decreased below the current size of the EC2 Fleet. Supported only for fleets of
   * type maintain.
   */
  excessCapacityTerminationPolicy?: ExcessCapacityTerminationPolicy;
  /** The launch template and overrides. */
  launchTemplateConfigs?: FleetLaunchTemplateConfigRequest[];
  /** The ID of the EC2 Fleet. */
  fleetId: string;
  targetCapacitySpecification?: TargetCapacitySpecificationRequest;
  /** Reserved. */
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyFleetRequestSchema: Schema<ActionModifyFleetRequest> =
  s.object<ActionModifyFleetRequest>(
    {
      action: s.defaulted(s.literal("ModifyFleet"), "ModifyFleet"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      excessCapacityTerminationPolicy: s.optional(s.lazy(() => excessCapacityTerminationPolicySchema)),
      launchTemplateConfigs: s.optional(s.array(s.lazy(() => fleetLaunchTemplateConfigRequestSchema))),
      fleetId: s.string(),
      targetCapacitySpecification: s.optional(s.lazy(() => targetCapacitySpecificationRequestSchema)),
      context: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        excessCapacityTerminationPolicy: "ExcessCapacityTerminationPolicy",
        launchTemplateConfigs: "LaunchTemplateConfigs",
        fleetId: "FleetId",
        targetCapacitySpecification: "TargetCapacitySpecification",
        context: "Context",
      },
    },
    { additionalProperties: s.json() },
  );
