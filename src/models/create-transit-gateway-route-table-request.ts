import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema,
  type TagSpecificationAmazonElasticComputeCloudFlowLogApi,
} from "./tag-specification-amazon-elastic-compute-cloud-flow-log-api.js";

export type CreateTransitGatewayRouteTableRequest = {
  /** The ID of the transit gateway. */
  transitGatewayId: string;
  /** The tags to apply to the transit gateway route table. */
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

export const createTransitGatewayRouteTableRequestSchema: Schema<CreateTransitGatewayRouteTableRequest> =
  s.object<CreateTransitGatewayRouteTableRequest>(
    {
      transitGatewayId: s.string(),
      tagSpecifications: s.optional(
        s.array(s.lazy(() => tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema)),
      ),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayId: "TransitGatewayId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
