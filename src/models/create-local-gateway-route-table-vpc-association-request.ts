import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateLocalGatewayRouteTableVpcAssociationRequest = {
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId: string;
  /** The ID of the VPC. */
  vpcId: string;
  /** The tags to assign to the local gateway route table VPC association. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLocalGatewayRouteTableVpcAssociationRequestSchema: Schema<CreateLocalGatewayRouteTableVpcAssociationRequest> =
  s.object<CreateLocalGatewayRouteTableVpcAssociationRequest>(
    {
      localGatewayRouteTableId: s.string(),
      vpcId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        vpcId: "VpcId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
