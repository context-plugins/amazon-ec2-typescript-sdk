import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTransitGatewayMulticastDomainRequest = {
  /** @default "DeleteTransitGatewayMulticastDomain" */
  action?: "DeleteTransitGatewayMulticastDomain";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTransitGatewayMulticastDomainRequestSchema: Schema<ActionDeleteTransitGatewayMulticastDomainRequest> =
  s.object<ActionDeleteTransitGatewayMulticastDomainRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteTransitGatewayMulticastDomain"),
        "DeleteTransitGatewayMulticastDomain",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMulticastDomainId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
