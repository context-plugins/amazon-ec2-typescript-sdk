import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudNetworkInterfacePermissionApiSchema,
  type StateAmazonElasticComputeCloudNetworkInterfacePermissionApi,
} from "./state-amazon-elastic-compute-cloud-network-interface-permission-api.js";

export type NetworkInterfacePermissionState = {
  /** The state of the permission. */
  state?: StateAmazonElasticComputeCloudNetworkInterfacePermissionApi;
  /** A status message, if applicable. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfacePermissionStateSchema: Schema<NetworkInterfacePermissionState> =
  s.object<NetworkInterfacePermissionState>(
    {
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudNetworkInterfacePermissionApiSchema)),
      statusMessage: s.optional(s.string()),
      _keysMap: {
        state: "State",
        statusMessage: "StatusMessage",
      },
    },
    { additionalProperties: s.json() },
  );
