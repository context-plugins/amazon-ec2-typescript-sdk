import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayAttachmentPropagationSchema,
  type TransitGatewayAttachmentPropagation,
} from "./transit-gateway-attachment-propagation.js";

export type GetTransitGatewayAttachmentPropagationsResult = {
  /** Information about the propagation route tables. */
  transitGatewayAttachmentPropagations?: TransitGatewayAttachmentPropagation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayAttachmentPropagationsResultSchema: Schema<GetTransitGatewayAttachmentPropagationsResult> =
  s.object<GetTransitGatewayAttachmentPropagationsResult>(
    {
      transitGatewayAttachmentPropagations: s.optional(
        s.array(s.lazy(() => transitGatewayAttachmentPropagationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayAttachmentPropagations: "TransitGatewayAttachmentPropagations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
