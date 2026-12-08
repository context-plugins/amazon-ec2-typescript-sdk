import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localGatewayVirtualInterfaceGroupSchema,
  type LocalGatewayVirtualInterfaceGroup,
} from "./local-gateway-virtual-interface-group.js";

export type DescribeLocalGatewayVirtualInterfaceGroupsResult = {
  /** The virtual interface groups. */
  localGatewayVirtualInterfaceGroups?: LocalGatewayVirtualInterfaceGroup[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLocalGatewayVirtualInterfaceGroupsResultSchema: Schema<DescribeLocalGatewayVirtualInterfaceGroupsResult> =
  s.object<DescribeLocalGatewayVirtualInterfaceGroupsResult>(
    {
      localGatewayVirtualInterfaceGroups: s.optional(
        s.array(s.lazy(() => localGatewayVirtualInterfaceGroupSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        localGatewayVirtualInterfaceGroups: "LocalGatewayVirtualInterfaceGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
