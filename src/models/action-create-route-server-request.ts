import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { persistRoutesSchema, type PersistRoutes } from "./persist-routes.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateRouteServerRequest = {
  /** @default "CreateRouteServer" */
  action?: "CreateRouteServer";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The private Autonomous System Number (ASN) for the Amazon side of the BGP session. Valid values
   * are from 1 to 4294967295. We recommend using a private ASN in the 64512–65534 (16-bit ASN) or
   * 4200000000–4294967294 (32-bit ASN) range.
   */
  amazonSideAsn: number;
  /** Unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Indicates whether routes should be persisted after all BGP sessions are terminated. */
  persistRoutes?: PersistRoutes;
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
   * Indicates whether SNS notifications should be enabled for route server events. Enabling SNS
   * notifications persists BGP status changes to an SNS topic provisioned by Amazon Web Services.
   */
  snsNotificationsEnabled?: boolean;
  /** The tags to apply to the route server during creation. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateRouteServerRequestSchema: Schema<ActionCreateRouteServerRequest> =
  s.object<ActionCreateRouteServerRequest>(
    {
      action: s.defaulted(s.literal("CreateRouteServer"), "CreateRouteServer"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      amazonSideAsn: s.int(),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      persistRoutes: s.optional(s.lazy(() => persistRoutesSchema)),
      persistRoutesDuration: s.optional(s.int()),
      snsNotificationsEnabled: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        amazonSideAsn: "AmazonSideAsn",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        persistRoutes: "PersistRoutes",
        persistRoutesDuration: "PersistRoutesDuration",
        snsNotificationsEnabled: "SnsNotificationsEnabled",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
