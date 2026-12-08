import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionExportTransitGatewayRoutesRequest = {
  /** @default "ExportTransitGatewayRoutes" */
  action?: "ExportTransitGatewayRoutes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the route table. */
  transitGatewayRouteTableId: string;
  /**
   * One or more filters. The possible values are: attachment.transit-gateway-attachment-id - The id
   * of the transit gateway attachment. attachment.resource-id - The resource id of the transit
   * gateway attachment. route-search.exact-match - The exact match of the specified filter.
   * route-search.longest-prefix-match - The longest prefix that matches the route.
   * route-search.subnet-of-match - The routes with a subnet that match the specified CIDR filter.
   * route-search.supernet-of-match - The routes with a CIDR that encompass the CIDR filter. For
   * example, if you have 10.0.1.0/29 and 10.0.1.0/31 routes in y
   */
  filters?: Filter[];
  /** The name of the S3 bucket. */
  s3Bucket: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExportTransitGatewayRoutesRequestSchema: Schema<ActionExportTransitGatewayRoutesRequest> =
  s.object<ActionExportTransitGatewayRoutesRequest>(
    {
      action: s.defaulted(s.literal("ExportTransitGatewayRoutes"), "ExportTransitGatewayRoutes"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayRouteTableId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      s3Bucket: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        filters: "Filters",
        s3Bucket: "S3Bucket",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
