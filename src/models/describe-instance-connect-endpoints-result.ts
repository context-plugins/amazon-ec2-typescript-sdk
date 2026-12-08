import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2InstanceConnectEndpointSchema,
  type Ec2InstanceConnectEndpoint,
} from "./ec2-instance-connect-endpoint.js";

export type DescribeInstanceConnectEndpointsResult = {
  /** Information about the EC2 Instance Connect Endpoints. */
  instanceConnectEndpoints?: Ec2InstanceConnectEndpoint[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceConnectEndpointsResultSchema: Schema<DescribeInstanceConnectEndpointsResult> =
  s.object<DescribeInstanceConnectEndpointsResult>(
    {
      instanceConnectEndpoints: s.optional(s.array(s.lazy(() => ec2InstanceConnectEndpointSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceConnectEndpoints: "InstanceConnectEndpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
