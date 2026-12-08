import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2InstanceConnectEndpointSchema,
  type Ec2InstanceConnectEndpoint,
} from "./ec2-instance-connect-endpoint.js";

export type CreateInstanceConnectEndpointResult = {
  instanceConnectEndpoint?: Ec2InstanceConnectEndpoint;
  /** Unique, case-sensitive idempotency token provided by the client in the the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceConnectEndpointResultSchema: Schema<CreateInstanceConnectEndpointResult> =
  s.object<CreateInstanceConnectEndpointResult>(
    {
      instanceConnectEndpoint: s.optional(s.lazy(() => ec2InstanceConnectEndpointSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        instanceConnectEndpoint: "InstanceConnectEndpoint",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
