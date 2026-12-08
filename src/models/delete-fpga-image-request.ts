import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFpgaImageRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the AFI. */
  fpgaImageId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFpgaImageRequestSchema: Schema<DeleteFpgaImageRequest> = s.object<DeleteFpgaImageRequest>(
  {
    dryRun: s.optional(s.boolean()),
    fpgaImageId: s.string(),
    _keysMap: {
      dryRun: "DryRun",
      fpgaImageId: "FpgaImageId",
    },
  },
  { additionalProperties: s.json() },
);
