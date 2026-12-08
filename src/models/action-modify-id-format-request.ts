import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyIdFormatRequest = {
  /** @default "ModifyIdFormat" */
  action?: "ModifyIdFormat";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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
  /** Indicate whether the resource should use longer IDs (17-character IDs). */
  useLongIds: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIdFormatRequestSchema: Schema<ActionModifyIdFormatRequest> =
  s.object<ActionModifyIdFormatRequest>(
    {
      action: s.defaulted(s.literal("ModifyIdFormat"), "ModifyIdFormat"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      resource: s.string(),
      useLongIds: s.boolean(),
      _keysMap: {
        action: "Action",
        version: "Version",
        resource: "Resource",
        useLongIds: "UseLongIds",
      },
    },
    { additionalProperties: s.json() },
  );
