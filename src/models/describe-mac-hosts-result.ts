import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { macHostSchema, type MacHost } from "./mac-host.js";

export type DescribeMacHostsResult = {
  /** Information about the EC2 Mac Dedicated Hosts. */
  macHosts?: MacHost[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMacHostsResultSchema: Schema<DescribeMacHostsResult> = s.object<DescribeMacHostsResult>(
  {
    macHosts: s.optional(s.array(s.lazy(() => macHostSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      macHosts: "MacHosts",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
