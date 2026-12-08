import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema,
  type TagSpecificationAmazonElasticComputeCloudFlowLogApi,
} from "./tag-specification-amazon-elastic-compute-cloud-flow-log-api.js";

export type ActionCreateTransitGatewayPolicyTableRequest = {
  /** @default "CreateTransitGatewayPolicyTable" */
  action?: "CreateTransitGatewayPolicyTable";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway used for the policy table. */
  transitGatewayId: string;
  /** The tags specification for the transit gateway policy table created during the request. */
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

export const actionCreateTransitGatewayPolicyTableRequestSchema: Schema<ActionCreateTransitGatewayPolicyTableRequest> =
  s.object<ActionCreateTransitGatewayPolicyTableRequest>(
    {
      action: s.defaulted(s.literal("CreateTransitGatewayPolicyTable"), "CreateTransitGatewayPolicyTable"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayId: s.string(),
      tagSpecifications: s.optional(
        s.array(s.lazy(() => tagSpecificationAmazonElasticComputeCloudFlowLogApiSchema)),
      ),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayId: "TransitGatewayId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
