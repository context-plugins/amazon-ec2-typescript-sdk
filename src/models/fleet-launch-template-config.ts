import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetLaunchTemplateOverridesSchema,
  type FleetLaunchTemplateOverrides,
} from "./fleet-launch-template-overrides.js";
import {
  fleetLaunchTemplateSpecificationSchema,
  type FleetLaunchTemplateSpecification,
} from "./fleet-launch-template-specification.js";

export type FleetLaunchTemplateConfig = {
  launchTemplateSpecification?: FleetLaunchTemplateSpecification;
  /** Any parameters that you specify override the same parameters in the launch template. */
  overrides?: FleetLaunchTemplateOverrides[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetLaunchTemplateConfigSchema: Schema<FleetLaunchTemplateConfig> =
  s.object<FleetLaunchTemplateConfig>(
    {
      launchTemplateSpecification: s.optional(s.lazy(() => fleetLaunchTemplateSpecificationSchema)),
      overrides: s.optional(s.array(s.lazy(() => fleetLaunchTemplateOverridesSchema))),
      _keysMap: {
        launchTemplateSpecification: "LaunchTemplateSpecification",
        overrides: "Overrides",
      },
    },
    { additionalProperties: s.json() },
  );
