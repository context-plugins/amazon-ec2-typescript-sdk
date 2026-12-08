import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolVariantErathjSchema, type ProtocolVariantErathj } from "./protocol-variant-erathj.js";
import {
  verifiedAccessEndpointPortRangeSchema,
  type VerifiedAccessEndpointPortRange,
} from "./verified-access-endpoint-port-range.js";

export type VerifiedAccessEndpointEniOptions = {
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The IP protocol. */
  protocol?: ProtocolVariantErathj;
  /** The IP port number. */
  port?: number;
  /** The port ranges. */
  portRanges?: VerifiedAccessEndpointPortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessEndpointEniOptionsSchema: Schema<VerifiedAccessEndpointEniOptions> =
  s.object<VerifiedAccessEndpointEniOptions>(
    {
      networkInterfaceId: s.optional(s.string()),
      protocol: s.optional(s.lazy(() => protocolVariantErathjSchema)),
      port: s.optional(s.int()),
      portRanges: s.optional(s.array(s.lazy(() => verifiedAccessEndpointPortRangeSchema))),
      _keysMap: {
        networkInterfaceId: "NetworkInterfaceId",
        protocol: "Protocol",
        port: "Port",
        portRanges: "PortRanges",
      },
    },
    { additionalProperties: s.json() },
  );
