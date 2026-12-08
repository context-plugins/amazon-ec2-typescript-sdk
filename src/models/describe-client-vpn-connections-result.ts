import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVpnConnectionSchema, type ClientVpnConnection } from "./client-vpn-connection.js";

export type DescribeClientVpnConnectionsResult = {
  /** Information about the active and terminated client connections. */
  connections?: ClientVpnConnection[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClientVpnConnectionsResultSchema: Schema<DescribeClientVpnConnectionsResult> =
  s.object<DescribeClientVpnConnectionsResult>(
    {
      connections: s.optional(s.array(s.lazy(() => clientVpnConnectionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        connections: "Connections",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
