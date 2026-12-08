import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceConnectEndpointDnsNamesSchema,
  type InstanceConnectEndpointDnsNames,
} from "./instance-connect-endpoint-dns-names.js";

export type InstanceConnectEndpointPublicDnsNames = {
  ipv4?: InstanceConnectEndpointDnsNames;
  dualstack?: InstanceConnectEndpointDnsNames;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceConnectEndpointPublicDnsNamesSchema: Schema<InstanceConnectEndpointPublicDnsNames> =
  s.object<InstanceConnectEndpointPublicDnsNames>(
    {
      ipv4: s.optional(s.lazy(() => instanceConnectEndpointDnsNamesSchema)),
      dualstack: s.optional(s.lazy(() => instanceConnectEndpointDnsNamesSchema)),
      _keysMap: {
        ipv4: "Ipv4",
        dualstack: "Dualstack",
      },
    },
    { additionalProperties: s.json() },
  );
