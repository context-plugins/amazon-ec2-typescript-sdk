import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createVerifiedAccessEndpointPortRangeSchema,
  type CreateVerifiedAccessEndpointPortRange,
} from "./create-verified-access-endpoint-port-range.js";
import { protocolVariantErathjSchema, type ProtocolVariantErathj } from "./protocol-variant-erathj.js";

export type CreateVerifiedAccessEndpointLoadBalancerOptions = {
  /** The IP protocol. */
  protocol?: ProtocolVariantErathj;
  /** The IP port number. */
  port?: number;
  /** The ARN of the load balancer. */
  loadBalancerArn?: string;
  /** The IDs of the subnets. You can specify only one subnet per Availability Zone. */
  subnetIds?: string[];
  /** The port ranges. */
  portRanges?: CreateVerifiedAccessEndpointPortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVerifiedAccessEndpointLoadBalancerOptionsSchema: Schema<CreateVerifiedAccessEndpointLoadBalancerOptions> =
  s.object<CreateVerifiedAccessEndpointLoadBalancerOptions>(
    {
      protocol: s.optional(s.lazy(() => protocolVariantErathjSchema)),
      port: s.optional(s.int()),
      loadBalancerArn: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      portRanges: s.optional(s.array(s.lazy(() => createVerifiedAccessEndpointPortRangeSchema))),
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
