import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamRouteProtectionFindingSchema,
  type IpamRouteProtectionFinding,
} from "./ipam-route-protection-finding.js";

export type GetIpamRouteProtectionFindingsResult = {
  /** The ID of the IPAM. */
  ipamId?: string;
  /** The route protection findings. */
  routeProtectionFindings?: IpamRouteProtectionFinding[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamRouteProtectionFindingsResultSchema: Schema<GetIpamRouteProtectionFindingsResult> =
  s.object<GetIpamRouteProtectionFindingsResult>(
    {
      ipamId: s.optional(s.string()),
      routeProtectionFindings: s.optional(s.array(s.lazy(() => ipamRouteProtectionFindingSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamId: "IpamId",
        routeProtectionFindings: "RouteProtectionFindings",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
