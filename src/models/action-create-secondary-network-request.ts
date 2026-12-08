import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateSecondaryNetworkRequest = {
  /** @default "CreateSecondaryNetwork" */
  action?: "CreateSecondaryNetwork";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The IPv4 CIDR block for the secondary network. The CIDR block size must be between /12 and /28.
   */
  ipv4CidrBlock: string;
  /** The type of secondary network. @default "rdma" */
  networkType?: "rdma";
  /** The tags to assign to the secondary network. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateSecondaryNetworkRequestSchema: Schema<ActionCreateSecondaryNetworkRequest> =
  s.object<ActionCreateSecondaryNetworkRequest>(
    {
      action: s.defaulted(s.literal("CreateSecondaryNetwork"), "CreateSecondaryNetwork"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      ipv4CidrBlock: s.string(),
      networkType: s.defaulted(s.literal("rdma"), "rdma"),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        ipv4CidrBlock: "Ipv4CidrBlock",
        networkType: "NetworkType",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
