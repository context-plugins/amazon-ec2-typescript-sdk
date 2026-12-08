import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamAddressHistoryRecordSchema,
  type IpamAddressHistoryRecord,
} from "./ipam-address-history-record.js";

export type GetIpamAddressHistoryResult = {
  /**
   * A historical record for a CIDR within an IPAM scope. If the CIDR is associated with an EC2
   * instance, you will see an object in the response for the instance and one for the network
   * interface.
   */
  historyRecords?: IpamAddressHistoryRecord[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamAddressHistoryResultSchema: Schema<GetIpamAddressHistoryResult> =
  s.object<GetIpamAddressHistoryResult>(
    {
      historyRecords: s.optional(s.array(s.lazy(() => ipamAddressHistoryRecordSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        historyRecords: "HistoryRecords",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
