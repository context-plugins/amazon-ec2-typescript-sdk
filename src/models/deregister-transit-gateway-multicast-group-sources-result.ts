import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastDeregisteredGroupSourcesSchema,
  type TransitGatewayMulticastDeregisteredGroupSources,
} from "./transit-gateway-multicast-deregistered-group-sources.js";

export type DeregisterTransitGatewayMulticastGroupSourcesResult = {
  deregisteredMulticastGroupSources?: TransitGatewayMulticastDeregisteredGroupSources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterTransitGatewayMulticastGroupSourcesResultSchema: Schema<DeregisterTransitGatewayMulticastGroupSourcesResult> =
  s.object<DeregisterTransitGatewayMulticastGroupSourcesResult>(
    {
      deregisteredMulticastGroupSources: s.optional(
        s.lazy(() => transitGatewayMulticastDeregisteredGroupSourcesSchema),
      ),
      _keysMap: {
        deregisteredMulticastGroupSources: "DeregisteredMulticastGroupSources",
      },
    },
    { additionalProperties: s.json() },
  );
