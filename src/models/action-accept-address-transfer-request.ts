import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionAcceptAddressTransferRequest = {
  /** @default "AcceptAddressTransfer" */
  action?: "AcceptAddressTransfer";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The Elastic IP address you are accepting for transfer. */
  address: string;
  /**
   * tag: - The key/value combination of a tag assigned to the resource. Use the tag key in the
   * filter name and the tag value as the filter value. For example, to find all resources that have
   * a tag with the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA
   * for the filter value.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAcceptAddressTransferRequestSchema: Schema<ActionAcceptAddressTransferRequest> =
  s.object<ActionAcceptAddressTransferRequest>(
    {
      action: s.defaulted(s.literal("AcceptAddressTransfer"), "AcceptAddressTransfer"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      address: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        address: "Address",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
