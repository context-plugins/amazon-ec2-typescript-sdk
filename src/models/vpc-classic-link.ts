import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type VpcClassicLink = {
  /** Indicates whether the VPC is enabled for ClassicLink. */
  classicLinkEnabled?: boolean;
  /** Any tags assigned to the VPC. */
  tags?: Tag[];
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcClassicLinkSchema: Schema<VpcClassicLink> = s.object<VpcClassicLink>(
  {
    classicLinkEnabled: s.optional(s.boolean()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    vpcId: s.optional(s.string()),
    _keysMap: {
      classicLinkEnabled: "ClassicLinkEnabled",
      tags: "Tags",
      vpcId: "VpcId",
    },
  },
  { additionalProperties: s.json() },
);
