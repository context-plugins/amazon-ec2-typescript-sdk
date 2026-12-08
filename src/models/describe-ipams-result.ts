import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamSchema, type Ipam } from "./ipam.js";

export type DescribeIpamsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the IPAMs. */
  ipams?: Ipam[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamsResultSchema: Schema<DescribeIpamsResult> = s.object<DescribeIpamsResult>(
  {
    nextToken: s.optional(s.string()),
    ipams: s.optional(s.array(s.lazy(() => ipamSchema))),
    _keysMap: {
      nextToken: "NextToken",
      ipams: "Ipams",
    },
  },
  { additionalProperties: s.json() },
);
