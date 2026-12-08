import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  internetGatewayAttachmentSchema,
  type InternetGatewayAttachment,
} from "./internet-gateway-attachment.js";
import { tagSchema, type Tag } from "./tag.js";

export type EgressOnlyInternetGateway = {
  /** Information about the attachment of the egress-only internet gateway. */
  attachments?: InternetGatewayAttachment[];
  /** The ID of the egress-only internet gateway. */
  egressOnlyInternetGatewayId?: string;
  /** The tags assigned to the egress-only internet gateway. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const egressOnlyInternetGatewaySchema: Schema<EgressOnlyInternetGateway> =
  s.object<EgressOnlyInternetGateway>(
    {
      attachments: s.optional(s.array(s.lazy(() => internetGatewayAttachmentSchema))),
      egressOnlyInternetGatewayId: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        attachments: "Attachments",
        egressOnlyInternetGatewayId: "EgressOnlyInternetGatewayId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
