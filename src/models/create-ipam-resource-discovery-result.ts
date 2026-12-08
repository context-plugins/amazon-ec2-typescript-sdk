import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamResourceDiscoverySchema, type IpamResourceDiscovery } from "./ipam-resource-discovery.js";

export type CreateIpamResourceDiscoveryResult = {
  ipamResourceDiscovery?: IpamResourceDiscovery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIpamResourceDiscoveryResultSchema: Schema<CreateIpamResourceDiscoveryResult> =
  s.object<CreateIpamResourceDiscoveryResult>(
    {
      ipamResourceDiscovery: s.optional(s.lazy(() => ipamResourceDiscoverySchema)),
      _keysMap: {
        ipamResourceDiscovery: "IpamResourceDiscovery",
      },
    },
    { additionalProperties: s.json() },
  );
