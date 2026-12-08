import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreatePublicIpv4PoolRequest = {
  /** @default "CreatePublicIpv4Pool" */
  action?: "CreatePublicIpv4Pool";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The key/value combination of a tag assigned to the resource. Use the tag key in the filter name
   * and the tag value as the filter value. For example, to find all resources that have a tag with
   * the key Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the
   * filter value.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * The Availability Zone (AZ) or Local Zone (LZ) network border group that the resource that the
   * IP address is assigned to is in. Defaults to an AZ network border group. For more information
   * on available Local Zones, see Local Zone availability in the Amazon EC2 User Guide.
   */
  networkBorderGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreatePublicIpv4PoolRequestSchema: Schema<ActionCreatePublicIpv4PoolRequest> =
  s.object<ActionCreatePublicIpv4PoolRequest>(
    {
      action: s.defaulted(s.literal("CreatePublicIpv4Pool"), "CreatePublicIpv4Pool"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      networkBorderGroup: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
        networkBorderGroup: "NetworkBorderGroup",
      },
    },
    { additionalProperties: s.json() },
  );
