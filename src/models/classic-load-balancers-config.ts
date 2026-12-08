import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { classicLoadBalancerSchema, type ClassicLoadBalancer } from "./classic-load-balancer.js";

export type ClassicLoadBalancersConfig = {
  /** One or more Classic Load Balancers. */
  classicLoadBalancers?: ClassicLoadBalancer[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classicLoadBalancersConfigSchema: Schema<ClassicLoadBalancersConfig> =
  s.object<ClassicLoadBalancersConfig>(
    {
      classicLoadBalancers: s.optional(s.array(s.lazy(() => classicLoadBalancerSchema))),
      _keysMap: {
        classicLoadBalancers: "ClassicLoadBalancers",
      },
    },
    { additionalProperties: s.json() },
  );
