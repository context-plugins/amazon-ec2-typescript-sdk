import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcPeeringConnectionSchema, type VpcPeeringConnection } from "./vpc-peering-connection.js";

export type CreateVpcPeeringConnectionResult = {
  vpcPeeringConnection?: VpcPeeringConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcPeeringConnectionResultSchema: Schema<CreateVpcPeeringConnectionResult> =
  s.object<CreateVpcPeeringConnectionResult>(
    {
      vpcPeeringConnection: s.optional(s.lazy(() => vpcPeeringConnectionSchema)),
      _keysMap: {
        vpcPeeringConnection: "VpcPeeringConnection",
      },
    },
    { additionalProperties: s.json() },
  );
