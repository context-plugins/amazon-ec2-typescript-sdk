import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamScopeSchema, type IpamScope } from "./ipam-scope.js";

export type DescribeIpamScopesResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** The scopes you want information on. */
  ipamScopes?: IpamScope[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamScopesResultSchema: Schema<DescribeIpamScopesResult> =
  s.object<DescribeIpamScopesResult>(
    {
      nextToken: s.optional(s.string()),
      ipamScopes: s.optional(s.array(s.lazy(() => ipamScopeSchema))),
      _keysMap: {
        nextToken: "NextToken",
        ipamScopes: "IpamScopes",
      },
    },
    { additionalProperties: s.json() },
  );
