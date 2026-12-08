import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { carrierGatewaySchema, type CarrierGateway } from "./carrier-gateway.js";

export type DescribeCarrierGatewaysResult = {
  /** Information about the carrier gateway. */
  carrierGateways?: CarrierGateway[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCarrierGatewaysResultSchema: Schema<DescribeCarrierGatewaysResult> =
  s.object<DescribeCarrierGatewaysResult>(
    {
      carrierGateways: s.optional(s.array(s.lazy(() => carrierGatewaySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        carrierGateways: "CarrierGateways",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
