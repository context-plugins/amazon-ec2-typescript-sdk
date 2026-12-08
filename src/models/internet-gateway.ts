import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internetGatewayAttachmentSchema,
  type InternetGatewayAttachment,
} from "./internet-gateway-attachment.js";
import { tagSchema, type Tag } from "./tag.js";

export type InternetGateway = {
  /** Any VPCs attached to the internet gateway. */
  attachments?: InternetGatewayAttachment[];
  /** The ID of the internet gateway. */
  internetGatewayId?: string;
  /** The ID of the Amazon Web Services account that owns the internet gateway. */
  ownerId?: string;
  /** Any tags assigned to the internet gateway. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internetGatewaySchema: Schema<InternetGateway> = s.object<InternetGateway>(
  {
    attachments: s.optional(s.array(s.lazy(() => internetGatewayAttachmentSchema))),
    internetGatewayId: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      attachments: "Attachments",
      internetGatewayId: "InternetGatewayId",
      ownerId: "OwnerId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
