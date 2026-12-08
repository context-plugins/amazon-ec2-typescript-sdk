import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createTransitGatewayMulticastDomainRequestOptionsSchema,
  type CreateTransitGatewayMulticastDomainRequestOptions,
} from "./create-transit-gateway-multicast-domain-request-options.js";
import {
  tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema,
  type TagSpecificationAmazonElasticComputeCloudFlowLogApi,
} from "./tag-specification-amazon-elastic-compute-cloud-flow-log-api.js";

export type ActionCreateTransitGatewayMulticastDomainRequest = {
  /** @default "CreateTransitGatewayMulticastDomain" */
  action?: "CreateTransitGatewayMulticastDomain";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway. */
  transitGatewayId: string;
  options?: CreateTransitGatewayMulticastDomainRequestOptions;
  /** The tags for the transit gateway multicast domain. */
  tagSpecifications?: TagSpecificationAmazonElasticComputeCloudFlowLogApi[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTransitGatewayMulticastDomainRequestSchema: Schema<ActionCreateTransitGatewayMulticastDomainRequest> =
  s.object<ActionCreateTransitGatewayMulticastDomainRequest>(
    {
      action: s.defaulted(
        s.literal("CreateTransitGatewayMulticastDomain"),
        "CreateTransitGatewayMulticastDomain",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayId: s.string(),
      options: s.optional(s.lazy(() => createTransitGatewayMulticastDomainRequestOptionsSchema)),
      tagSpecifications: s.optional(
        s.array(s.lazy(() => tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema)),
      ),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayId: "TransitGatewayId",
        options: "Options",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
