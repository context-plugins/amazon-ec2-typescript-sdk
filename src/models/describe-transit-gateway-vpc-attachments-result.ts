import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayVpcAttachmentSchema,
  type TransitGatewayVpcAttachment,
} from "./transit-gateway-vpc-attachment.js";

export type DescribeTransitGatewayVpcAttachmentsResult = {
  /** Information about the VPC attachments. */
  transitGatewayVpcAttachments?: TransitGatewayVpcAttachment[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayVpcAttachmentsResultSchema: Schema<DescribeTransitGatewayVpcAttachmentsResult> =
  s.object<DescribeTransitGatewayVpcAttachmentsResult>(
    {
      transitGatewayVpcAttachments: s.optional(s.array(s.lazy(() => transitGatewayVpcAttachmentSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayVpcAttachments: "TransitGatewayVpcAttachments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
