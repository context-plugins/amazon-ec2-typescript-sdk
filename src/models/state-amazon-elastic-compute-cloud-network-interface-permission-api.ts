import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the permission. */
export const StateAmazonElasticComputeCloudNetworkInterfacePermissionApi = {
  Pending: "pending",
  Granted: "granted",
  Revoking: "revoking",
  Revoked: "revoked",
} as const;
export type StateAmazonElasticComputeCloudNetworkInterfacePermissionApi =
  | (typeof StateAmazonElasticComputeCloudNetworkInterfacePermissionApi)[keyof typeof StateAmazonElasticComputeCloudNetworkInterfacePermissionApi]
  | (string & {});

export const stateAmazonElasticComputeCloudNetworkInterfacePermissionApiSchema: EnumSchema<StateAmazonElasticComputeCloudNetworkInterfacePermissionApi> =
  s.enumOf<StateAmazonElasticComputeCloudNetworkInterfacePermissionApi>(
    StateAmazonElasticComputeCloudNetworkInterfacePermissionApi,
  );
