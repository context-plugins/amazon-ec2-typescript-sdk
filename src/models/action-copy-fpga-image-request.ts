import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCopyFpgaImageRequest = {
  /** @default "CopyFpgaImage" */
  action?: "CopyFpgaImage";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the source AFI. */
  sourceFpgaImageId: string;
  /** The description for the new AFI. */
  description?: string;
  /** The name for the new AFI. The default is the name of the source AFI. */
  name?: string;
  /** The Region that contains the source AFI. */
  sourceRegion: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopyFpgaImageRequestSchema: Schema<ActionCopyFpgaImageRequest> =
  s.object<ActionCopyFpgaImageRequest>(
    {
      action: s.defaulted(s.literal("CopyFpgaImage"), "CopyFpgaImage"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      sourceFpgaImageId: s.string(),
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      sourceRegion: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        sourceFpgaImageId: "SourceFpgaImageId",
        description: "Description",
        name: "Name",
        sourceRegion: "SourceRegion",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
