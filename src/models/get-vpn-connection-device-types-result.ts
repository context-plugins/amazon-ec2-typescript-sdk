import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpnConnectionDeviceTypeSchema, type VpnConnectionDeviceType } from "./vpn-connection-device-type.js";

export type GetVpnConnectionDeviceTypesResult = {
  /** List of customer gateway devices that have a sample configuration file available for use. */
  vpnConnectionDeviceTypes?: VpnConnectionDeviceType[];
  /**
   * The NextToken value to include in a future GetVpnConnectionDeviceTypes request. When the
   * results of a GetVpnConnectionDeviceTypes request exceed MaxResults, this value can be used to
   * retrieve the next page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpnConnectionDeviceTypesResultSchema: Schema<GetVpnConnectionDeviceTypesResult> =
  s.object<GetVpnConnectionDeviceTypesResult>(
    {
      vpnConnectionDeviceTypes: s.optional(s.array(s.lazy(() => vpnConnectionDeviceTypeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        vpnConnectionDeviceTypes: "VpnConnectionDeviceTypes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
