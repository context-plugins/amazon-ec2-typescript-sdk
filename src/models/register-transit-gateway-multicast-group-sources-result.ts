import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayMulticastRegisteredGroupSourcesSchema,
  type TransitGatewayMulticastRegisteredGroupSources,
} from "./transit-gateway-multicast-registered-group-sources.js";

export type RegisterTransitGatewayMulticastGroupSourcesResult = {
  registeredMulticastGroupSources?: TransitGatewayMulticastRegisteredGroupSources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerTransitGatewayMulticastGroupSourcesResultSchema: Schema<RegisterTransitGatewayMulticastGroupSourcesResult> =
  s.object<RegisterTransitGatewayMulticastGroupSourcesResult>(
    {
      registeredMulticastGroupSources: s.optional(
        s.lazy(() => transitGatewayMulticastRegisteredGroupSourcesSchema),
      ),
      _keysMap: {
        registeredMulticastGroupSources: "RegisteredMulticastGroupSources",
      },
    },
    { additionalProperties: s.json() },
  );
