import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2InstanceConnectEndpointSchema,
  type Ec2InstanceConnectEndpoint,
} from "./ec2-instance-connect-endpoint.js";

export type DeleteInstanceConnectEndpointResult = {
  instanceConnectEndpoint?: Ec2InstanceConnectEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstanceConnectEndpointResultSchema: Schema<DeleteInstanceConnectEndpointResult> =
  s.object<DeleteInstanceConnectEndpointResult>(
    {
      instanceConnectEndpoint: s.optional(s.lazy(() => ec2InstanceConnectEndpointSchema)),
      _keysMap: {
        instanceConnectEndpoint: "InstanceConnectEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
