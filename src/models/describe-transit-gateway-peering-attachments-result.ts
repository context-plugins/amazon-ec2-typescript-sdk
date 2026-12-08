import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPeeringAttachmentSchema,
  type TransitGatewayPeeringAttachment,
} from "./transit-gateway-peering-attachment.js";

export type DescribeTransitGatewayPeeringAttachmentsResult = {
  /** The transit gateway peering attachments. */
  transitGatewayPeeringAttachments?: TransitGatewayPeeringAttachment[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayPeeringAttachmentsResultSchema: Schema<DescribeTransitGatewayPeeringAttachmentsResult> =
  s.object<DescribeTransitGatewayPeeringAttachmentsResult>(
    {
      transitGatewayPeeringAttachments: s.optional(
        s.array(s.lazy(() => transitGatewayPeeringAttachmentSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayPeeringAttachments: "TransitGatewayPeeringAttachments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
