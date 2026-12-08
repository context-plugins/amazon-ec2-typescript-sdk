import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createTransitGatewayConnectRequestOptionsSchema,
  type CreateTransitGatewayConnectRequestOptions,
} from "./create-transit-gateway-connect-request-options.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateTransitGatewayConnectRequest = {
  /**
   * The ID of the transit gateway attachment. You can specify a VPC attachment or Amazon Web
   * Services Direct Connect attachment.
   */
  transportTransitGatewayAttachmentId: string;
  options: CreateTransitGatewayConnectRequestOptions;
  /** The tags to apply to the Connect attachment. */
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

export const createTransitGatewayConnectRequestSchema: Schema<CreateTransitGatewayConnectRequest> =
  s.object<CreateTransitGatewayConnectRequest>(
    {
      transportTransitGatewayAttachmentId: s.string(),
      options: createTransitGatewayConnectRequestOptionsSchema,
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transportTransitGatewayAttachmentId: "TransportTransitGatewayAttachmentId",
        options: "Options",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
