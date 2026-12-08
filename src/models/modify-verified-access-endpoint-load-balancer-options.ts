import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyVerifiedAccessEndpointPortRangeSchema,
  type ModifyVerifiedAccessEndpointPortRange,
} from "./modify-verified-access-endpoint-port-range.js";
import { protocolVariantErathjSchema, type ProtocolVariantErathj } from "./protocol-variant-erathj.js";

export type ModifyVerifiedAccessEndpointLoadBalancerOptions = {
  /** The IDs of the subnets. */
  subnetIds?: string[];
  /** The IP protocol. */
  protocol?: ProtocolVariantErathj;
  /** The IP port number. */
  port?: number;
  /** The port ranges. */
  portRanges?: ModifyVerifiedAccessEndpointPortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessEndpointLoadBalancerOptionsSchema: Schema<ModifyVerifiedAccessEndpointLoadBalancerOptions> =
  s.object<ModifyVerifiedAccessEndpointLoadBalancerOptions>(
    {
      subnetIds: s.optional(s.array(s.string())),
      protocol: s.optional(s.lazy(() => protocolVariantErathjSchema)),
      port: s.optional(s.int()),
      portRanges: s.optional(s.array(s.lazy(() => modifyVerifiedAccessEndpointPortRangeSchema))),
      _keysMap: {
        subnetIds: "SubnetIds",
        protocol: "Protocol",
        port: "Port",
        portRanges: "PortRanges",
      },
    },
    { additionalProperties: s.json() },
  );
