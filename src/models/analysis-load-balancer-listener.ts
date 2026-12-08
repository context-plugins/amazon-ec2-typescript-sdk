import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalysisLoadBalancerListener = {
  /** The port on which the load balancer is listening. */
  loadBalancerPort?: number;
  /** [Classic Load Balancers] The back-end port for the listener. */
  instancePort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisLoadBalancerListenerSchema: Schema<AnalysisLoadBalancerListener> =
  s.object<AnalysisLoadBalancerListener>(
    {
      loadBalancerPort: s.optional(s.int()),
      instancePort: s.optional(s.int()),
      _keysMap: {
        loadBalancerPort: "LoadBalancerPort",
        instancePort: "InstancePort",
      },
    },
    { additionalProperties: s.json() },
  );
