import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageCriterionSchema, type ImageCriterion } from "./image-criterion.js";
import { managedBySchema, type ManagedBy } from "./managed-by.js";

export type GetAllowedImagesSettingsResult = {
  /**
   * The current state of the Allowed AMIs setting at the account level in the specified Amazon Web
   * Services Region. Possible values: disabled: All AMIs are allowed. audit-mode: All AMIs are
   * allowed, but the ImageAllowed field is set to true if the AMI would be allowed with the current
   * list of criteria if allowed AMIs was enabled. enabled: Only AMIs matching the image criteria
   * are discoverable and available for use.
   */
  state?: string;
  /**
   * The list of criteria for images that are discoverable and usable in the account in the
   * specified Amazon Web Services Region.
   */
  imageCriteria?: ImageCriterion[];
  /**
   * The entity that manages the Allowed AMIs settings. Possible values include: account - The
   * Allowed AMIs settings is managed by the account. declarative-policy - The Allowed AMIs settings
   * is managed by a declarative policy and can't be modified by the account.
   */
  managedBy?: ManagedBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAllowedImagesSettingsResultSchema: Schema<GetAllowedImagesSettingsResult> =
  s.object<GetAllowedImagesSettingsResult>(
    {
      state: s.optional(s.string()),
      imageCriteria: s.optional(s.array(s.lazy(() => imageCriterionSchema))),
      managedBy: s.optional(s.lazy(() => managedBySchema)),
      _keysMap: {
        state: "State",
        imageCriteria: "ImageCriteria",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
