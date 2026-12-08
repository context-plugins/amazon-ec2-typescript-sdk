import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyIdentityIdFormatRequest = {
  /**
   * The type of resource: bundle | conversion-task | customer-gateway | dhcp-options |
   * elastic-ip-allocation | elastic-ip-association | export-task | flow-log | image | import-task |
   * internet-gateway | network-acl | network-acl-association | network-interface |
   * network-interface-attachment | prefix-list | route-table | route-table-association |
   * security-group | subnet | subnet-cidr-block-association | vpc | vpc-cidr-block-association |
   * vpc-endpoint | vpc-peering-connection | vpn-connection | vpn-gateway. Alternatively, use the
   * all-current option to include all resource types that are currently wit
   */
  resource: string;
  /** Indicates whether the resource should use longer IDs (17-character IDs) */
  useLongIds: boolean;
  /**
   * The ARN of the principal, which can be an IAM user, IAM role, or the root user. Specify all to
   * modify the ID format for all IAM users, IAM roles, and the root user of the account.
   */
  principalArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIdentityIdFormatRequestSchema: Schema<ModifyIdentityIdFormatRequest> =
  s.object<ModifyIdentityIdFormatRequest>(
    {
      resource: s.string(),
      useLongIds: s.boolean(),
      principalArn: s.string(),
      _keysMap: {
        resource: "Resource",
        useLongIds: "UseLongIds",
        principalArn: "PrincipalArn",
      },
    },
    { additionalProperties: s.json() },
  );
