import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableImageBlockPublicAccessRequest = {
  /**
   * Specify block-new-sharing to enable block public access for AMIs at the account level in the
   * specified Region. This will block any attempt to publicly share your AMIs in the specified
   * Region.
   *
   * @default "block-new-sharing"
   */
  imageBlockPublicAccessState?: "block-new-sharing";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableImageBlockPublicAccessRequestSchema: Schema<EnableImageBlockPublicAccessRequest> =
  s.object<EnableImageBlockPublicAccessRequest>(
    {
      imageBlockPublicAccessState: s.defaulted(s.literal("block-new-sharing"), "block-new-sharing"),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        imageBlockPublicAccessState: "ImageBlockPublicAccessState",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
