import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateCarrierGatewayRequest = {
  /** The ID of the VPC to associate with the carrier gateway. */
  vpcId: string;
  /** The tags to associate with the carrier gateway. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCarrierGatewayRequestSchema: Schema<CreateCarrierGatewayRequest> =
  s.object<CreateCarrierGatewayRequest>(
    {
      vpcId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        vpcId: "VpcId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
