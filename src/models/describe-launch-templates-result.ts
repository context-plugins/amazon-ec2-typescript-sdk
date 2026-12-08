import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTemplateSchema, type LaunchTemplate } from "./launch-template.js";

export type DescribeLaunchTemplatesResult = {
  /** Information about the launch templates. */
  launchTemplates?: LaunchTemplate[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLaunchTemplatesResultSchema: Schema<DescribeLaunchTemplatesResult> =
  s.object<DescribeLaunchTemplatesResult>(
    {
      launchTemplates: s.optional(s.array(s.lazy(() => launchTemplateSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        launchTemplates: "LaunchTemplates",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
