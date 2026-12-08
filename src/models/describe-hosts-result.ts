import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostSchema, type Host } from "./host.js";

export type DescribeHostsResult = {
  /** Information about the Dedicated Hosts. */
  hosts?: Host[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHostsResultSchema: Schema<DescribeHostsResult> = s.object<DescribeHostsResult>(
  {
    hosts: s.optional(s.array(s.lazy(() => hostSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      hosts: "Hosts",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
