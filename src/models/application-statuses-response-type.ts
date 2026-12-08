import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceApplicationStatusSchema,
  type InstanceApplicationStatus,
} from "./instance-application-status.js";

export type ApplicationStatusesResponseType = {
  /** The application status information for the instances. */
  instances?: InstanceApplicationStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationStatusesResponseTypeSchema: Schema<ApplicationStatusesResponseType> =
  s.object<ApplicationStatusesResponseType>(
    {
      instances: s.optional(s.array(s.lazy(() => instanceApplicationStatusSchema))),
      _keysMap: {
        instances: "Instances",
      },
    },
    { additionalProperties: s.json() },
  );
