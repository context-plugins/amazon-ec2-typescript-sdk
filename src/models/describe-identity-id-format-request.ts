import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeIdentityIdFormatRequest = {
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
  /** The ARN of the principal, which can be an IAM role, IAM user, or the root user. */
  principalArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIdentityIdFormatRequestSchema: Schema<DescribeIdentityIdFormatRequest> =
  s.object<DescribeIdentityIdFormatRequest>(
    {
      resource: s.optional(s.string()),
      principalArn: s.string(),
      _keysMap: {
        resource: "Resource",
        principalArn: "PrincipalArn",
      },
    },
    { additionalProperties: s.json() },
  );
