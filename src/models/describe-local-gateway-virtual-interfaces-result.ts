import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localGatewayVirtualInterfaceSchema,
  type LocalGatewayVirtualInterface,
} from "./local-gateway-virtual-interface.js";

export type DescribeLocalGatewayVirtualInterfacesResult = {
  /** Information about the virtual interfaces. */
  localGatewayVirtualInterfaces?: LocalGatewayVirtualInterface[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLocalGatewayVirtualInterfacesResultSchema: Schema<DescribeLocalGatewayVirtualInterfacesResult> =
  s.object<DescribeLocalGatewayVirtualInterfacesResult>(
    {
      localGatewayVirtualInterfaces: s.optional(s.array(s.lazy(() => localGatewayVirtualInterfaceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        localGatewayVirtualInterfaces: "LocalGatewayVirtualInterfaces",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
