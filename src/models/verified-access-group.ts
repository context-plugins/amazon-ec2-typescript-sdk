import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  verifiedAccessSseSpecificationResponseSchema,
  type VerifiedAccessSseSpecificationResponse,
} from "./verified-access-sse-specification-response.js";

export type VerifiedAccessGroup = {
  /** The ID of the Verified Access group. */
  verifiedAccessGroupId?: string;
  /** The ID of the Amazon Web Services Verified Access instance. */
  verifiedAccessInstanceId?: string;
  /** A description for the Amazon Web Services Verified Access group. */
  description?: string;
  /** The Amazon Web Services account number that owns the group. */
  owner?: string;
  /** The ARN of the Verified Access group. */
  verifiedAccessGroupArn?: string;
  /** The creation time. */
  creationTime?: string;
  /** The last updated time. */
  lastUpdatedTime?: string;
  /** The deletion time. */
  deletionTime?: string;
  /** The tags. */
  tags?: Tag[];
  sseSpecification?: VerifiedAccessSseSpecificationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessGroupSchema: Schema<VerifiedAccessGroup> = s.object<VerifiedAccessGroup>(
  {
    verifiedAccessGroupId: s.optional(s.string()),
    verifiedAccessInstanceId: s.optional(s.string()),
    description: s.optional(s.string()),
    owner: s.optional(s.string()),
    verifiedAccessGroupArn: s.optional(s.string()),
    creationTime: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.string()),
    deletionTime: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    sseSpecification: s.optional(s.lazy(() => verifiedAccessSseSpecificationResponseSchema)),
    _keysMap: {
      verifiedAccessGroupId: "VerifiedAccessGroupId",
      verifiedAccessInstanceId: "VerifiedAccessInstanceId",
      description: "Description",
      owner: "Owner",
      verifiedAccessGroupArn: "VerifiedAccessGroupArn",
      creationTime: "CreationTime",
      lastUpdatedTime: "LastUpdatedTime",
      deletionTime: "DeletionTime",
      tags: "Tags",
      sseSpecification: "SseSpecification",
    },
  },
  { additionalProperties: s.json() },
);
