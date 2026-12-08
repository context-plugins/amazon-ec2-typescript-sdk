import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolVariantErathjSchema, type ProtocolVariantErathj } from "./protocol-variant-erathj.js";
import {
  verifiedAccessEndpointPortRangeSchema,
  type VerifiedAccessEndpointPortRange,
} from "./verified-access-endpoint-port-range.js";

export type VerifiedAccessEndpointLoadBalancerOptions = {
  /** The IP protocol. */
  protocol?: ProtocolVariantErathj;
  /** The IP port number. */
  port?: number;
  /** The ARN of the load balancer. */
  loadBalancerArn?: string;
  /** The IDs of the subnets. */
  subnetIds?: string[];
  /** The port ranges. */
  portRanges?: VerifiedAccessEndpointPortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessEndpointLoadBalancerOptionsSchema: Schema<VerifiedAccessEndpointLoadBalancerOptions> =
  s.object<VerifiedAccessEndpointLoadBalancerOptions>(
    {
      protocol: s.optional(s.lazy(() => protocolVariantErathjSchema)),
      port: s.optional(s.int()),
      loadBalancerArn: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      portRanges: s.optional(s.array(s.lazy(() => verifiedAccessEndpointPortRangeSchema))),
      _keysMap: {
        protocol: "Protocol",
        port: "Port",
        loadBalancerArn: "LoadBalancerArn",
        subnetIds: "SubnetIds",
        portRanges: "PortRanges",
      },
    },
    { additionalProperties: s.json() },
  );
