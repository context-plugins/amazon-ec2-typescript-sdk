import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetIpamAddressHistoryRequest = {
  /** @default "GetIpamAddressHistory" */
  action?: "GetIpamAddressHistory";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The CIDR you want the history of. The CIDR can be an IPv4 or IPv6 IP address range. If you
   * enter a /16 IPv4 CIDR, you will get records that match it exactly. You will not get records for
   * any subnets within the /16 CIDR.
   */
  cidr: string;
  /** The ID of the IPAM scope that the CIDR is in. */
  ipamScopeId: string;
  /** The ID of the VPC you want your history records filtered by. */
  vpcId?: string;
  /**
   * The start of the time period for which you are looking for history. If you omit this option, it
   * will default to the value of EndTime.
   */
  startTime?: Date;
  /**
   * The end of the time period for which you are looking for history. If you omit this option, it
   * will default to the current time.
   */
  endTime?: Date;
  /** The maximum number of historical results you would like returned per page. Defaults to 100. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetIpamAddressHistoryRequestSchema: Schema<ActionGetIpamAddressHistoryRequest> =
  s.object<ActionGetIpamAddressHistoryRequest>(
    {
      action: s.defaulted(s.literal("GetIpamAddressHistory"), "GetIpamAddressHistory"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      cidr: s.string(),
      ipamScopeId: s.string(),
      vpcId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        cidr: "Cidr",
        ipamScopeId: "IpamScopeId",
        vpcId: "VpcId",
        startTime: "StartTime",
        endTime: "EndTime",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
