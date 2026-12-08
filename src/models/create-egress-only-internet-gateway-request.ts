import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateEgressOnlyInternetGatewayRequest = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the VPC for which to create the egress-only internet gateway. */
  vpcId: string;
  /** The tags to assign to the egress-only internet gateway. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEgressOnlyInternetGatewayRequestSchema: Schema<CreateEgressOnlyInternetGatewayRequest> =
  s.object<CreateEgressOnlyInternetGatewayRequest>(
    {
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      vpcId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        clientToken: "ClientToken",
        dryRun: "DryRun",
        vpcId: "VpcId",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
