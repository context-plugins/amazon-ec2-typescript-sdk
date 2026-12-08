import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bundleTaskSchema, type BundleTask } from "./bundle-task.js";

export type BundleInstanceResult = {
  bundleTask?: BundleTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bundleInstanceResultSchema: Schema<BundleInstanceResult> = s.object<BundleInstanceResult>(
  {
    bundleTask: s.optional(s.lazy(() => bundleTaskSchema)),
    _keysMap: {
      bundleTask: "BundleTask",
    },
  },
  { additionalProperties: s.json() },
);
