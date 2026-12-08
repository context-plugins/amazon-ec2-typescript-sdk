import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateCoipPoolRequest = {
  /** @default "CreateCoipPool" */
  action?: "CreateCoipPool";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId: string;
  /** The tags to assign to the CoIP address pool. */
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

export const actionCreateCoipPoolRequestSchema: Schema<ActionCreateCoipPoolRequest> =
  s.object<ActionCreateCoipPoolRequest>(
    {
      action: s.defaulted(s.literal("CreateCoipPool"), "CreateCoipPool"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      localGatewayRouteTableId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
