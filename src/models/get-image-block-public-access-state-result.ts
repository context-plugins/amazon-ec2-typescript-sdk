import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedByGetImageBlockPublicAccessStateResultSchema,
  type ManagedByGetImageBlockPublicAccessStateResult,
} from "./managed-by-get-image-block-public-access-state-result.js";

export type GetImageBlockPublicAccessStateResult = {
  /**
   * The current state of block public access for AMIs at the account level in the specified Amazon
   * Web Services Region. Possible values: block-new-sharing - Any attempt to publicly share your
   * AMIs in the specified Region is blocked. unblocked - Your AMIs in the specified Region can be
   * publicly shared.
   */
  imageBlockPublicAccessState?: string;
  /**
   * The entity that manages the state for block public access for AMIs. Possible values include:
   * account - The state is managed by the account. declarative-policy - The state is managed by a
   * declarative policy and can't be modified by the account.
   */
  managedBy?: ManagedByGetImageBlockPublicAccessStateResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImageBlockPublicAccessStateResultSchema: Schema<GetImageBlockPublicAccessStateResult> =
  s.object<GetImageBlockPublicAccessStateResult>(
    {
      imageBlockPublicAccessState: s.optional(s.string()),
      managedBy: s.optional(s.lazy(() => managedByGetImageBlockPublicAccessStateResultSchema)),
      _keysMap: {
        imageBlockPublicAccessState: "ImageBlockPublicAccessState",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
