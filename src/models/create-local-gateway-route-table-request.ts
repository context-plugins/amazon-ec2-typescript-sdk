import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type CreateLocalGatewayRouteTableRequest = {
  /** The ID of the local gateway. */
  localGatewayId: string;
  /** The mode of the local gateway route table. */
  mode?: Mode;
  /** The tags assigned to the local gateway route table. */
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

export const createLocalGatewayRouteTableRequestSchema: Schema<CreateLocalGatewayRouteTableRequest> =
  s.object<CreateLocalGatewayRouteTableRequest>(
    {
      localGatewayId: s.string(),
      mode: s.optional(s.lazy(() => modeSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        localGatewayId: "LocalGatewayId",
        mode: "Mode",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
