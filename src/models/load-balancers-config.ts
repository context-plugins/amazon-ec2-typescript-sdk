import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  classicLoadBalancersConfigSchema,
  type ClassicLoadBalancersConfig,
} from "./classic-load-balancers-config.js";
import { targetGroupsConfigSchema, type TargetGroupsConfig } from "./target-groups-config.js";

export type LoadBalancersConfig = {
  classicLoadBalancersConfig?: ClassicLoadBalancersConfig;
  targetGroupsConfig?: TargetGroupsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancersConfigSchema: Schema<LoadBalancersConfig> = s.object<LoadBalancersConfig>(
  {
    classicLoadBalancersConfig: s.optional(s.lazy(() => classicLoadBalancersConfigSchema)),
    targetGroupsConfig: s.optional(s.lazy(() => targetGroupsConfigSchema)),
    _keysMap: {
      classicLoadBalancersConfig: "ClassicLoadBalancersConfig",
      targetGroupsConfig: "TargetGroupsConfig",
    },
  },
  { additionalProperties: s.json() },
);
