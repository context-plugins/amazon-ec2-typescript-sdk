import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationStatusCheckResponseObjectSchema,
  type ApplicationStatusCheckResponseObject,
} from "./application-status-check-response-object.js";

export type ModifyApplicationStatusCheckResult = {
  applicationStatusCheck?: ApplicationStatusCheckResponseObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyApplicationStatusCheckResultSchema: Schema<ModifyApplicationStatusCheckResult> =
  s.object<ModifyApplicationStatusCheckResult>(
    {
      applicationStatusCheck: s.optional(s.lazy(() => applicationStatusCheckResponseObjectSchema)),
      _keysMap: {
        applicationStatusCheck: "ApplicationStatusCheck",
      },
    },
    { additionalProperties: s.json() },
  );
