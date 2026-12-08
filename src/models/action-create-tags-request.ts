import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateTagsRequest = {
  /** @default "CreateTags" */
  action?: "CreateTags";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The IDs of the resources, separated by spaces. Constraints: Up to 1000 resource IDs. We
   * recommend breaking up this request into smaller batches.
   */
  resources: string[];
  /**
   * The tags. The value parameter is required, but if you don't want the tag to have a value,
   * specify the parameter with no value, and we set the value to an empty string.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTagsRequestSchema: Schema<ActionCreateTagsRequest> =
  s.object<ActionCreateTagsRequest>(
    {
      action: s.defaulted(s.literal("CreateTags"), "CreateTags"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      resources: s.array(s.string()),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        resources: "Resources",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
