import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetNetworkSchema, type TargetNetwork } from "./target-network.js";

export type DescribeClientVpnTargetNetworksResult = {
  /** Information about the associated target networks. */
  clientVpnTargetNetworks?: TargetNetwork[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClientVpnTargetNetworksResultSchema: Schema<DescribeClientVpnTargetNetworksResult> =
  s.object<DescribeClientVpnTargetNetworksResult>(
    {
      clientVpnTargetNetworks: s.optional(s.array(s.lazy(() => targetNetworkSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        clientVpnTargetNetworks: "ClientVpnTargetNetworks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
