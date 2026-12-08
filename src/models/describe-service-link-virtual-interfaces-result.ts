import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceLinkVirtualInterfaceSchema,
  type ServiceLinkVirtualInterface,
} from "./service-link-virtual-interface.js";

export type DescribeServiceLinkVirtualInterfacesResult = {
  /** Describes the service link virtual interfaces. */
  serviceLinkVirtualInterfaces?: ServiceLinkVirtualInterface[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServiceLinkVirtualInterfacesResultSchema: Schema<DescribeServiceLinkVirtualInterfacesResult> =
  s.object<DescribeServiceLinkVirtualInterfacesResult>(
    {
      serviceLinkVirtualInterfaces: s.optional(s.array(s.lazy(() => serviceLinkVirtualInterfaceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        serviceLinkVirtualInterfaces: "ServiceLinkVirtualInterfaces",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
