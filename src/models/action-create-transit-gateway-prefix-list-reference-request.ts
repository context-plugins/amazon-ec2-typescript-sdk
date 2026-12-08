import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateTransitGatewayPrefixListReferenceRequest = {
  /** @default "CreateTransitGatewayPrefixListReference" */
  action?: "CreateTransitGatewayPrefixListReference";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId: string;
  /** The ID of the prefix list that is used for destination matches. */
  prefixListId: string;
  /** The ID of the attachment to which traffic is routed. */
  transitGatewayAttachmentId?: string;
  /** Indicates whether to drop traffic that matches this route. */
  blackhole?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTransitGatewayPrefixListReferenceRequestSchema: Schema<ActionCreateTransitGatewayPrefixListReferenceRequest> =
  s.object<ActionCreateTransitGatewayPrefixListReferenceRequest>(
    {
      action: s.defaulted(
        s.literal("CreateTransitGatewayPrefixListReference"),
        "CreateTransitGatewayPrefixListReference",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayRouteTableId: s.string(),
      prefixListId: s.string(),
      transitGatewayAttachmentId: s.optional(s.string()),
      blackhole: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        prefixListId: "PrefixListId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        blackhole: "Blackhole",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
