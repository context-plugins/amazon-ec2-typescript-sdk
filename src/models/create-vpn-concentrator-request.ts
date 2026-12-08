import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateVpnConcentratorRequest = {
  /** The type of VPN concentrator to create. @default "ipsec.1" */
  type?: "ipsec.1";
  /** The ID of the transit gateway to attach the VPN concentrator to. */
  transitGatewayId?: string;
  /** The tags to apply to the VPN concentrator during creation. */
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

export const createVpnConcentratorRequestSchema: Schema<CreateVpnConcentratorRequest> =
  s.object<CreateVpnConcentratorRequest>(
    {
      type: s.defaulted(s.literal("ipsec.1"), "ipsec.1"),
      transitGatewayId: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        type: "Type",
        transitGatewayId: "TransitGatewayId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
