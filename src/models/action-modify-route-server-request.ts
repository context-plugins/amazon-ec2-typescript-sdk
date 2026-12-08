import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  persistRoutesVariantGntmdwSchema,
  type PersistRoutesVariantGntmdw,
} from "./persist-routes-variant-gntmdw.js";

export type ActionModifyRouteServerRequest = {
  /** @default "ModifyRouteServer" */
  action?: "ModifyRouteServer";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the route server to modify. */
  routeServerId: string;
  /**
   * Specifies whether to persist routes after all BGP sessions are terminated. enable: Routes will
   * be persisted in FIB and RIB after all BGP sessions are terminated. disable: Routes will not be
   * persisted in FIB and RIB after all BGP sessions are terminated. reset: If a route server has
   * persisted routes due to all BGP sessions having ended, reset will withdraw all routes and reset
   * route server to an empty FIB and RIB.
   */
  persistRoutes?: PersistRoutesVariantGntmdw;
  /**
   * The number of minutes a route server will wait after BGP is re-established to unpersist the
   * routes in the FIB and RIB. Value must be in the range of 1-5. Required if PersistRoutes is
   * enabled. If you set the duration to 1 minute, then when your network appliance re-establishes
   * BGP with route server, it has 1 minute to relearn it's adjacent network and advertise those
   * routes to route server before route server resumes normal functionality. In most cases, 1
   * minute is probably sufficient. If, however, you have concerns that your BGP network may not be
   * capable of fully re-establishing and re-learni
   */
  persistRoutesDuration?: number;
  /**
   * Specifies whether to enable SNS notifications for route server events. Enabling SNS
   * notifications persists BGP status changes to an SNS topic provisioned by Amazon Web Services.
   */
  snsNotificationsEnabled?: boolean;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyRouteServerRequestSchema: Schema<ActionModifyRouteServerRequest> =
  s.object<ActionModifyRouteServerRequest>(
    {
      action: s.defaulted(s.literal("ModifyRouteServer"), "ModifyRouteServer"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      routeServerId: s.string(),
      persistRoutes: s.optional(s.lazy(() => persistRoutesVariantGntmdwSchema)),
      persistRoutesDuration: s.optional(s.int()),
      snsNotificationsEnabled: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        routeServerId: "RouteServerId",
        persistRoutes: "PersistRoutes",
        persistRoutesDuration: "PersistRoutesDuration",
        snsNotificationsEnabled: "SnsNotificationsEnabled",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
