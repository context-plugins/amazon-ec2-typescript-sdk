import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest = {
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId: string;
  /** The ID of the local gateway route table virtual interface group association. */
  localGatewayVirtualInterfaceGroupId: string;
  /** The tags assigned to the local gateway route table virtual interface group association. */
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

export const createLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequestSchema: Schema<CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest> =
  s.object<CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationRequest>(
    {
      localGatewayRouteTableId: s.string(),
      localGatewayVirtualInterfaceGroupId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        localGatewayVirtualInterfaceGroupId: "LocalGatewayVirtualInterfaceGroupId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
