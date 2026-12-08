import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceDetailSchema, type ServiceDetail } from "./service-detail.js";

export type DescribeVpcEndpointServicesResult = {
  /** The supported services. */
  serviceNames?: string[];
  /** Information about the service. */
  serviceDetails?: ServiceDetail[];
  /**
   * The token to use when requesting the next set of items. If there are no additional items to
   * return, the string is empty.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointServicesResultSchema: Schema<DescribeVpcEndpointServicesResult> =
  s.object<DescribeVpcEndpointServicesResult>(
    {
      serviceNames: s.optional(s.array(s.string())),
      serviceDetails: s.optional(s.array(s.lazy(() => serviceDetailSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        serviceNames: "ServiceNames",
        serviceDetails: "ServiceDetails",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
