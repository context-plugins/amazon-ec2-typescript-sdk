import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTemplateVersionSchema, type LaunchTemplateVersion } from "./launch-template-version.js";

export type DescribeLaunchTemplateVersionsResult = {
  /** Information about the launch template versions. */
  launchTemplateVersions?: LaunchTemplateVersion[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLaunchTemplateVersionsResultSchema: Schema<DescribeLaunchTemplateVersionsResult> =
  s.object<DescribeLaunchTemplateVersionsResult>(
    {
      launchTemplateVersions: s.optional(s.array(s.lazy(() => launchTemplateVersionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        launchTemplateVersions: "LaunchTemplateVersions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
