import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkAclSchema, type NetworkAcl } from "./network-acl.js";

export type DescribeNetworkAclsResult = {
  /** Information about the network ACLs. */
  networkAcls?: NetworkAcl[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkAclsResultSchema: Schema<DescribeNetworkAclsResult> =
  s.object<DescribeNetworkAclsResult>(
    {
      networkAcls: s.optional(s.array(s.lazy(() => networkAclSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkAcls: "NetworkAcls",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
