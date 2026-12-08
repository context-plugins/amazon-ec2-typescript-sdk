import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  healthCheckPathDestinationRequestObjectSchema,
  type HealthCheckPathDestinationRequestObject,
} from "./health-check-path-destination-request-object.js";
import {
  healthCheckPathSourceRequestObjectSchema,
  type HealthCheckPathSourceRequestObject,
} from "./health-check-path-source-request-object.js";

export type HealthCheckPathRequestObject = {
  source?: HealthCheckPathSourceRequestObject;
  /** The destinations for the health check path. */
  destinations?: HealthCheckPathDestinationRequestObject[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthCheckPathRequestObjectSchema: Schema<HealthCheckPathRequestObject> =
  s.object<HealthCheckPathRequestObject>(
    {
      source: s.optional(s.lazy(() => healthCheckPathSourceRequestObjectSchema)),
      destinations: s.optional(s.array(s.lazy(() => healthCheckPathDestinationRequestObjectSchema))),
      _keysMap: {
        source: "Source",
        destinations: "Destinations",
      },
    },
    { additionalProperties: s.json() },
  );
