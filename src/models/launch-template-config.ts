import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetLaunchTemplateSpecificationSchema,
  type FleetLaunchTemplateSpecification,
} from "./fleet-launch-template-specification.js";
import { launchTemplateOverridesSchema, type LaunchTemplateOverrides } from "./launch-template-overrides.js";

export type LaunchTemplateConfig = {
  launchTemplateSpecification?: FleetLaunchTemplateSpecification;
  /** Any parameters that you specify override the same parameters in the launch template. */
  overrides?: LaunchTemplateOverrides[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateConfigSchema: Schema<LaunchTemplateConfig> = s.object<LaunchTemplateConfig>(
  {
    launchTemplateSpecification: s.optional(s.lazy(() => fleetLaunchTemplateSpecificationSchema)),
    overrides: s.optional(s.array(s.lazy(() => launchTemplateOverridesSchema))),
    _keysMap: {
      launchTemplateSpecification: "LaunchTemplateSpecification",
      overrides: "Overrides",
    },
  },
  { additionalProperties: s.json() },
);
