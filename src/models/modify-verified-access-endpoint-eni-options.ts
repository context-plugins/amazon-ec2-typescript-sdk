import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyVerifiedAccessEndpointPortRangeSchema,
  type ModifyVerifiedAccessEndpointPortRange,
} from "./modify-verified-access-endpoint-port-range.js";
import { protocolVariantErathjSchema, type ProtocolVariantErathj } from "./protocol-variant-erathj.js";

export type ModifyVerifiedAccessEndpointEniOptions = {
  /** The IP protocol. */
  protocol?: ProtocolVariantErathj;
  /** The IP port number. */
  port?: number;
  /** The port ranges. */
  portRanges?: ModifyVerifiedAccessEndpointPortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessEndpointEniOptionsSchema: Schema<ModifyVerifiedAccessEndpointEniOptions> =
  s.object<ModifyVerifiedAccessEndpointEniOptions>(
    {
      protocol: s.optional(s.lazy(() => protocolVariantErathjSchema)),
      port: s.optional(s.int()),
      portRanges: s.optional(s.array(s.lazy(() => modifyVerifiedAccessEndpointPortRangeSchema))),
      _keysMap: {
        protocol: "Protocol",
        port: "Port",
        portRanges: "PortRanges",
      },
    },
    { additionalProperties: s.json() },
  );
