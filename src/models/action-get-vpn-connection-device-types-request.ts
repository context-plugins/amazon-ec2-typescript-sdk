import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetVpnConnectionDeviceTypesRequest = {
  /** @default "GetVpnConnectionDeviceTypes" */
  action?: "GetVpnConnectionDeviceTypes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The maximum number of results returned by GetVpnConnectionDeviceTypes in paginated output. When
   * this parameter is used, GetVpnConnectionDeviceTypes only returns MaxResults results in a single
   * page along with a NextToken response element. The remaining results of the initial request can
   * be seen by sending another GetVpnConnectionDeviceTypes request with the returned NextToken
   * value. This value can be between 200 and 1000. If this parameter is not used, then
   * GetVpnConnectionDeviceTypes returns all results.
   */
  maxResults?: number;
  /**
   * The NextToken value returned from a previous paginated GetVpnConnectionDeviceTypes request
   * where MaxResults was used and the results exceeded the value of that parameter. Pagination
   * continues from the end of the previous results that returned the NextToken value. This value is
   * null when there are no more results to return.
   */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetVpnConnectionDeviceTypesRequestSchema: Schema<ActionGetVpnConnectionDeviceTypesRequest> =
  s.object<ActionGetVpnConnectionDeviceTypesRequest>(
    {
      action: s.defaulted(s.literal("GetVpnConnectionDeviceTypes"), "GetVpnConnectionDeviceTypes"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
