import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeInstallationStatusSchema, type RouteInstallationStatus } from "./route-installation-status.js";

export type RouteServerRouteInstallationDetail = {
  /** The ID of the route table where the route is being installed. */
  routeTableId?: string;
  /** The current installation status of the route in the route table. */
  routeInstallationStatus?: RouteInstallationStatus;
  /** The reason for the current installation status of the route. */
  routeInstallationStatusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerRouteInstallationDetailSchema: Schema<RouteServerRouteInstallationDetail> =
  s.object<RouteServerRouteInstallationDetail>(
    {
      routeTableId: s.optional(s.string()),
      routeInstallationStatus: s.optional(s.lazy(() => routeInstallationStatusSchema)),
      routeInstallationStatusReason: s.optional(s.string()),
      _keysMap: {
        routeTableId: "RouteTableId",
        routeInstallationStatus: "RouteInstallationStatus",
        routeInstallationStatusReason: "RouteInstallationStatusReason",
      },
    },
    { additionalProperties: s.json() },
  );
