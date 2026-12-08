import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  healthCheckPathDestinationResponseObjectSchema,
  type HealthCheckPathDestinationResponseObject,
} from "./health-check-path-destination-response-object.js";
import {
  healthCheckPathSourceResponseObjectSchema,
  type HealthCheckPathSourceResponseObject,
} from "./health-check-path-source-response-object.js";

export type HealthCheckPathResponseObject = {
  source?: HealthCheckPathSourceResponseObject;
  /** The destinations for the health check path. */
  destinations?: HealthCheckPathDestinationResponseObject[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthCheckPathResponseObjectSchema: Schema<HealthCheckPathResponseObject> =
  s.object<HealthCheckPathResponseObject>(
    {
      source: s.optional(s.lazy(() => healthCheckPathSourceResponseObjectSchema)),
      destinations: s.optional(s.array(s.lazy(() => healthCheckPathDestinationResponseObjectSchema))),
      _keysMap: {
        source: "Source",
        destinations: "Destinations",
      },
    },
    { additionalProperties: s.json() },
  );
