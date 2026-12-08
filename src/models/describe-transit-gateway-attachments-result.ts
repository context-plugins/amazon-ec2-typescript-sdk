import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayAttachmentSchema,
  type TransitGatewayAttachment,
} from "./transit-gateway-attachment.js";

export type DescribeTransitGatewayAttachmentsResult = {
  /** Information about the attachments. */
  transitGatewayAttachments?: TransitGatewayAttachment[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayAttachmentsResultSchema: Schema<DescribeTransitGatewayAttachmentsResult> =
  s.object<DescribeTransitGatewayAttachmentsResult>(
    {
      transitGatewayAttachments: s.optional(s.array(s.lazy(() => transitGatewayAttachmentSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayAttachments: "TransitGatewayAttachments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
