import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bundleTaskSchema, type BundleTask } from "./bundle-task.js";

export type DescribeBundleTasksResult = {
  /** Information about the bundle tasks. */
  bundleTasks?: BundleTask[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBundleTasksResultSchema: Schema<DescribeBundleTasksResult> =
  s.object<DescribeBundleTasksResult>(
    {
      bundleTasks: s.optional(s.array(s.lazy(() => bundleTaskSchema))),
      _keysMap: {
        bundleTasks: "BundleTasks",
      },
    },
    { additionalProperties: s.json() },
  );
