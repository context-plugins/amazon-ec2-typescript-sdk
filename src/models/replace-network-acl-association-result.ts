import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplaceNetworkAclAssociationResult = {
  /** The ID of the new association. */
  newAssociationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceNetworkAclAssociationResultSchema: Schema<ReplaceNetworkAclAssociationResult> =
  s.object<ReplaceNetworkAclAssociationResult>(
    {
      newAssociationId: s.optional(s.string()),
      _keysMap: {
        newAssociationId: "NewAssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
