import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localGatewaySchema, type LocalGateway } from "./local-gateway.js";

export type DescribeLocalGatewaysResult = {
  /** Information about the local gateways. */
  localGateways?: LocalGateway[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLocalGatewaysResultSchema: Schema<DescribeLocalGatewaysResult> =
  s.object<DescribeLocalGatewaysResult>(
    {
      localGateways: s.optional(s.array(s.lazy(() => localGatewaySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        localGateways: "LocalGateways",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
