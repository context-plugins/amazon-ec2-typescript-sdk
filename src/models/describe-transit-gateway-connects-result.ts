import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transitGatewayConnectSchema, type TransitGatewayConnect } from "./transit-gateway-connect.js";

export type DescribeTransitGatewayConnectsResult = {
  /** Information about the Connect attachments. */
  transitGatewayConnects?: TransitGatewayConnect[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayConnectsResultSchema: Schema<DescribeTransitGatewayConnectsResult> =
  s.object<DescribeTransitGatewayConnectsResult>(
    {
      transitGatewayConnects: s.optional(s.array(s.lazy(() => transitGatewayConnectSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayConnects: "TransitGatewayConnects",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
