import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the subnet association. */
export const StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi = {
  PendingAcceptance: "pendingAcceptance",
  Associating: "associating",
  Associated: "associated",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
  Rejected: "rejected",
  Failed: "failed",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayMulticastDomainApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi>(
    StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi,
  );
