import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPrefixListResolverRuleSchema,
  type IpamPrefixListResolverRule,
} from "./ipam-prefix-list-resolver-rule.js";

export type GetIpamPrefixListResolverRulesResult = {
  /** The CIDR selection rules for the IPAM prefix list resolver. */
  rules?: IpamPrefixListResolverRule[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamPrefixListResolverRulesResultSchema: Schema<GetIpamPrefixListResolverRulesResult> =
  s.object<GetIpamPrefixListResolverRulesResult>(
    {
      rules: s.optional(s.array(s.lazy(() => ipamPrefixListResolverRuleSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        rules: "Rules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
