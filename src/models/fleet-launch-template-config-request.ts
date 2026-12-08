import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetLaunchTemplateOverridesRequestSchema,
  type FleetLaunchTemplateOverridesRequest,
} from "./fleet-launch-template-overrides-request.js";
import {
  fleetLaunchTemplateSpecificationRequestSchema,
  type FleetLaunchTemplateSpecificationRequest,
} from "./fleet-launch-template-specification-request.js";

export type FleetLaunchTemplateConfigRequest = {
  launchTemplateSpecification?: FleetLaunchTemplateSpecificationRequest;
  /**
   * Any parameters that you specify override the same parameters in the launch template. For fleets
   * of type request and maintain, a maximum of 300 items is allowed across all launch templates.
   */
  overrides?: FleetLaunchTemplateOverridesRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetLaunchTemplateConfigRequestSchema: Schema<FleetLaunchTemplateConfigRequest> =
  s.object<FleetLaunchTemplateConfigRequest>(
    {
      launchTemplateSpecification: s.optional(s.lazy(() => fleetLaunchTemplateSpecificationRequestSchema)),
      overrides: s.optional(s.array(s.lazy(() => fleetLaunchTemplateOverridesRequestSchema))),
      _keysMap: {
        launchTemplateSpecification: "LaunchTemplateSpecification",
        overrides: "Overrides",
      },
    },
    { additionalProperties: s.json() },
  );
