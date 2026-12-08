import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeIdFormatRequest = {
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

export const describeIdFormatRequestSchema: Schema<DescribeIdFormatRequest> =
  s.object<DescribeIdFormatRequest>(
    {
      resource: s.optional(s.string()),
      _keysMap: {
        resource: "Resource",
      },
    },
    { additionalProperties: s.json() },
  );
