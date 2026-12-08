import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVpnEndpointSchema, type ClientVpnEndpoint } from "./client-vpn-endpoint.js";

export type DescribeClientVpnEndpointsResult = {
  /** Information about the Client VPN endpoints. */
  clientVpnEndpoints?: ClientVpnEndpoint[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClientVpnEndpointsResultSchema: Schema<DescribeClientVpnEndpointsResult> =
  s.object<DescribeClientVpnEndpointsResult>(
    {
      clientVpnEndpoints: s.optional(s.array(s.lazy(() => clientVpnEndpointSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        clientVpnEndpoints: "ClientVpnEndpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
