import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeIdFormatRequest = {
  /** @default "DescribeIdFormat" */
  action?: "DescribeIdFormat";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The type of resource: bundle | conversion-task | customer-gateway | dhcp-options |
   * elastic-ip-allocation | elastic-ip-association | export-task | flow-log | image | import-task |
   * instance | internet-gateway | network-acl | network-acl-association | network-interface |
   * network-interface-attachment | prefix-list | reservation | route-table |
   * route-table-association | security-group | snapshot | subnet | subnet-cidr-block-association |
   * volume | vpc | vpc-cidr-block-association | vpc-endpoint | vpc-peering-connection |
   * vpn-connection | vpn-gateway
   */
  resource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIdFormatRequestSchema: Schema<ActionDescribeIdFormatRequest> =
  s.object<ActionDescribeIdFormatRequest>(
    {
      action: s.defaulted(s.literal("DescribeIdFormat"), "DescribeIdFormat"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      resource: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        resource: "Resource",
      },
    },
    { additionalProperties: s.json() },
  );
