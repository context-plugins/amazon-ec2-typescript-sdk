import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type NetworkInsightsAccessScope = {
  /** The ID of the Network Access Scope. */
  networkInsightsAccessScopeId?: string;
  /** The Amazon Resource Name (ARN) of the Network Access Scope. */
  networkInsightsAccessScopeArn?: string;
  /** The creation date. */
  createdDate?: Date;
  /** The last updated date. */
  updatedDate?: Date;
  /** The tags. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInsightsAccessScopeSchema: Schema<NetworkInsightsAccessScope> =
  s.object<NetworkInsightsAccessScope>(
    {
      networkInsightsAccessScopeId: s.optional(s.string()),
      networkInsightsAccessScopeArn: s.optional(s.string()),
      createdDate: s.optional(s.dateTime()),
      updatedDate: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        networkInsightsAccessScopeId: "NetworkInsightsAccessScopeId",
        networkInsightsAccessScopeArn: "NetworkInsightsAccessScopeArn",
        createdDate: "CreatedDate",
        updatedDate: "UpdatedDate",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
