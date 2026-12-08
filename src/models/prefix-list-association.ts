import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrefixListAssociation = {
  /** The ID of the resource. */
  resourceId?: string;
  /** The owner of the resource. */
  resourceOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefixListAssociationSchema: Schema<PrefixListAssociation> = s.object<PrefixListAssociation>(
  {
    resourceId: s.optional(s.string()),
    resourceOwner: s.optional(s.string()),
    _keysMap: {
      resourceId: "ResourceId",
      resourceOwner: "ResourceOwner",
    },
  },
  { additionalProperties: s.json() },
);
