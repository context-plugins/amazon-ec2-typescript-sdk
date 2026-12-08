import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRouteServerBfdStatusSchema,
  type StatusRouteServerBfdStatus,
} from "./status-route-server-bfd-status.js";

export type RouteServerBfdStatus = {
  /** The operational status of the BFD session. */
  status?: StatusRouteServerBfdStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerBfdStatusSchema: Schema<RouteServerBfdStatus> = s.object<RouteServerBfdStatus>(
  {
    status: s.optional(s.lazy(() => statusRouteServerBfdStatusSchema)),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
