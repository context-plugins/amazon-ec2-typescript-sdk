import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateRouteTableRequest = {
  /** @default "CreateRouteTable" */
  action?: "CreateRouteTable";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The tags to assign to the route table. */
  tagSpecifications?: TagSpecification[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the VPC. */
  vpcId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateRouteTableRequestSchema: Schema<ActionCreateRouteTableRequest> =
  s.object<ActionCreateRouteTableRequest>(
    {
      action: s.defaulted(s.literal("CreateRouteTable"), "CreateRouteTable"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      vpcId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        dryRun: "DryRun",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
