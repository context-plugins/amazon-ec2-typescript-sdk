import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVpnRouteSchema, type ClientVpnRoute } from "./client-vpn-route.js";

export type DescribeClientVpnRoutesResult = {
  /** Information about the Client VPN endpoint routes. */
  routes?: ClientVpnRoute[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClientVpnRoutesResultSchema: Schema<DescribeClientVpnRoutesResult> =
  s.object<DescribeClientVpnRoutesResult>(
    {
      routes: s.optional(s.array(s.lazy(() => clientVpnRouteSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routes: "Routes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
