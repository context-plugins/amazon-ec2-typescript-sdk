import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateLocalGatewayVirtualInterfaceGroupRequest = {
  /** @default "CreateLocalGatewayVirtualInterfaceGroup" */
  action?: "CreateLocalGatewayVirtualInterfaceGroup";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the local gateway. */
  localGatewayId: string;
  /** The Autonomous System Number(ASN) for the local Border Gateway Protocol (BGP). */
  localBgpAsn?: number;
  /** The extended 32-bit ASN for the local BGP configuration. */
  localBgpAsnExtended?: number;
  /**
   * The tags to apply to the local gateway virtual interface group when the resource is being
   * created.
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

export const actionCreateLocalGatewayVirtualInterfaceGroupRequestSchema: Schema<ActionCreateLocalGatewayVirtualInterfaceGroupRequest> =
  s.object<ActionCreateLocalGatewayVirtualInterfaceGroupRequest>(
    {
      action: s.defaulted(
        s.literal("CreateLocalGatewayVirtualInterfaceGroup"),
        "CreateLocalGatewayVirtualInterfaceGroup",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      localGatewayId: s.string(),
      localBgpAsn: s.optional(s.int()),
      localBgpAsnExtended: s.optional(s.int()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        localGatewayId: "LocalGatewayId",
        localBgpAsn: "LocalBgpAsn",
        localBgpAsnExtended: "LocalBgpAsnExtended",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
