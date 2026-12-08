import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpnConnectionAmazonElasticComputeCloudVpnConnectionApiSchema,
  type VpnConnectionAmazonElasticComputeCloudVpnConnectionApi,
} from "./vpn-connection-amazon-elastic-compute-cloud-vpn-connection-api.js";

export type CreateVpnConnectionResult = {
  vpnConnection?: VpnConnectionAmazonElasticComputeCloudVpnConnectionApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpnConnectionResultSchema: Schema<CreateVpnConnectionResult> =
  s.object<CreateVpnConnectionResult>(
    {
      vpnConnection: s.optional(s.lazy(() => vpnConnectionAmazonElasticComputeCloudVpnConnectionApiSchema)),
      _keysMap: {
        vpnConnection: "VpnConnection",
      },
    },
    { additionalProperties: s.json() },
  );
