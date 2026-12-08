import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import {
  transitGatewayRequestOptionsSchema,
  type TransitGatewayRequestOptions,
} from "./transit-gateway-request-options.js";

export type CreateTransitGatewayRequest = {
  /** A description of the transit gateway. */
  description?: string;
  options?: TransitGatewayRequestOptions;
  /** The tags to apply to the transit gateway. */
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

export const createTransitGatewayRequestSchema: Schema<CreateTransitGatewayRequest> =
  s.object<CreateTransitGatewayRequest>(
    {
      description: s.optional(s.string()),
      options: s.optional(s.lazy(() => transitGatewayRequestOptionsSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        description: "Description",
        options: "Options",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
