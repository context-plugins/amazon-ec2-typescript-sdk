import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createTransitGatewayConnectRequestOptionsSchema,
  type CreateTransitGatewayConnectRequestOptions,
} from "./create-transit-gateway-connect-request-options.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateTransitGatewayConnectRequest = {
  /** @default "CreateTransitGatewayConnect" */
  action?: "CreateTransitGatewayConnect";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionCreateTransitGatewayConnectRequestSchema: Schema<ActionCreateTransitGatewayConnectRequest> =
  s.object<ActionCreateTransitGatewayConnectRequest>(
    {
      action: s.defaulted(s.literal("CreateTransitGatewayConnect"), "CreateTransitGatewayConnect"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transportTransitGatewayAttachmentId: s.string(),
      options: createTransitGatewayConnectRequestOptionsSchema,
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transportTransitGatewayAttachmentId: "TransportTransitGatewayAttachmentId",
        options: "Options",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
