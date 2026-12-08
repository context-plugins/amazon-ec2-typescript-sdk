import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The lifecycle state of the association when you associate or disassociate a resource discovery.
 * associate-in-progress - Resource discovery is being associated. associate-complete - Resource
 * discovery association is complete. associate-failed - Resource discovery association has failed.
 * disassociate-in-progress - Resource discovery is being disassociated. disassociate-complete -
 * Resource discovery disassociation is complete. disassociate-failed - Resource discovery
 * disassociation has failed. isolate-in-progress - Amazon Web Services account that created the
 * resource discovery association has be
 */
export const StateAmazonElasticComputeCloudIpamResourceDiscoveryApi = {
  AssociateInProgress: "associate-in-progress",
  AssociateComplete: "associate-complete",
  AssociateFailed: "associate-failed",
  DisassociateInProgress: "disassociate-in-progress",
  DisassociateComplete: "disassociate-complete",
  DisassociateFailed: "disassociate-failed",
  IsolateInProgress: "isolate-in-progress",
  IsolateComplete: "isolate-complete",
  RestoreInProgress: "restore-in-progress",
} as const;
export type StateAmazonElasticComputeCloudIpamResourceDiscoveryApi =
  | (typeof StateAmazonElasticComputeCloudIpamResourceDiscoveryApi)[keyof typeof StateAmazonElasticComputeCloudIpamResourceDiscoveryApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamResourceDiscoveryApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamResourceDiscoveryApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamResourceDiscoveryApi>(
    StateAmazonElasticComputeCloudIpamResourceDiscoveryApi,
  );
