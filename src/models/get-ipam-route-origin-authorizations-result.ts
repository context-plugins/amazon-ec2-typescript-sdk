import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamRouteOriginAuthorizationInfoSchema,
  type IpamRouteOriginAuthorizationInfo,
} from "./ipam-route-origin-authorization-info.js";

export type GetIpamRouteOriginAuthorizationsResult = {
  /** The Route Origin Authorizations published to the RPKI. */
  ipamRouteOriginAuthorizations?: IpamRouteOriginAuthorizationInfo[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamRouteOriginAuthorizationsResultSchema: Schema<GetIpamRouteOriginAuthorizationsResult> =
  s.object<GetIpamRouteOriginAuthorizationsResult>(
    {
      ipamRouteOriginAuthorizations: s.optional(
        s.array(s.lazy(() => ipamRouteOriginAuthorizationInfoSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamRouteOriginAuthorizations: "IpamRouteOriginAuthorizations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
