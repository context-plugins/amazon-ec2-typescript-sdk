import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyVerifiedAccessEndpointRdsOptions = {
  /** The IDs of the subnets. */
  subnetIds?: string[];
  /** The port. */
  port?: number;
  /** The RDS endpoint. */
  rdsEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessEndpointRdsOptionsSchema: Schema<ModifyVerifiedAccessEndpointRdsOptions> =
  s.object<ModifyVerifiedAccessEndpointRdsOptions>(
    {
      subnetIds: s.optional(s.array(s.string())),
      port: s.optional(s.int()),
      rdsEndpoint: s.optional(s.string()),
      _keysMap: {
        subnetIds: "SubnetIds",
        port: "Port",
        rdsEndpoint: "RdsEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
