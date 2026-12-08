import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamResourceDiscoverySchema, type IpamResourceDiscovery } from "./ipam-resource-discovery.js";

export type DeleteIpamResourceDiscoveryResult = {
  ipamResourceDiscovery?: IpamResourceDiscovery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamResourceDiscoveryResultSchema: Schema<DeleteIpamResourceDiscoveryResult> =
  s.object<DeleteIpamResourceDiscoveryResult>(
    {
      ipamResourceDiscovery: s.optional(s.lazy(() => ipamResourceDiscoverySchema)),
      _keysMap: {
        ipamResourceDiscovery: "IpamResourceDiscovery",
      },
    },
    { additionalProperties: s.json() },
  );
