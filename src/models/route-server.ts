import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { persistRoutesStateSchema, type PersistRoutesState } from "./persist-routes-state.js";
import { stateRouteServerSchema, type StateRouteServer } from "./state-route-server.js";
import { tagSchema, type Tag } from "./tag.js";

export type RouteServer = {
  /** The unique identifier of the route server. */
  routeServerId?: string;
  /**
   * The Border Gateway Protocol (BGP) Autonomous System Number (ASN) for the appliance. Valid
   * values are from 1 to 4294967295. We recommend using a private ASN in the 64512–65534 (16-bit
   * ASN) or 4200000000–4294967294 (32-bit ASN) range.
   */
  amazonSideAsn?: number;
  /** The current state of the route server. */
  state?: StateRouteServer;
  /** Any tags assigned to the route server. */
  tags?: Tag[];
  /** The current state of route persistence for the route server. */
  persistRoutesState?: PersistRoutesState;
  /**
   * The number of minutes a route server will wait after BGP is re-established to unpersist the
   * routes in the FIB and RIB. Value must be in the range of 1-5. The default value is 1. Only
   * valid if persistRoutesState is 'enabled'. If you set the duration to 1 minute, then when your
   * network appliance re-establishes BGP with route server, it has 1 minute to relearn it's
   * adjacent network and advertise those routes to route server before route server resumes normal
   * functionality. In most cases, 1 minute is probably sufficient. If, however, you have concerns
   * that your BGP network may not be capable of fu
   */
  persistRoutesDuration?: number;
  /**
   * Indicates whether SNS notifications are enabled for the route server. Enabling SNS
   * notifications persists BGP status changes to an SNS topic provisioned by Amazon Web Services.
   */
  snsNotificationsEnabled?: boolean;
  /** The ARN of the SNS topic where notifications are published. */
  snsTopicArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeServerSchema: Schema<RouteServer> = s.object<RouteServer>(
  {
    routeServerId: s.optional(s.string()),
    amazonSideAsn: s.optional(s.int()),
    state: s.optional(s.lazy(() => stateRouteServerSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    persistRoutesState: s.optional(s.lazy(() => persistRoutesStateSchema)),
    persistRoutesDuration: s.optional(s.int()),
    snsNotificationsEnabled: s.optional(s.boolean()),
    snsTopicArn: s.optional(s.string()),
    _keysMap: {
      routeServerId: "RouteServerId",
      amazonSideAsn: "AmazonSideAsn",
      state: "State",
      tags: "Tags",
      persistRoutesState: "PersistRoutesState",
      persistRoutesDuration: "PersistRoutesDuration",
      snsNotificationsEnabled: "SnsNotificationsEnabled",
      snsTopicArn: "SnsTopicArn",
    },
  },
  { additionalProperties: s.json() },
);
