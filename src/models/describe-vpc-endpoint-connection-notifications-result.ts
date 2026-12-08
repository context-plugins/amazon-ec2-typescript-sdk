import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionNotificationSchema, type ConnectionNotification } from "./connection-notification.js";

export type DescribeVpcEndpointConnectionNotificationsResult = {
  /** The notifications. */
  connectionNotificationSet?: ConnectionNotification[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointConnectionNotificationsResultSchema: Schema<DescribeVpcEndpointConnectionNotificationsResult> =
  s.object<DescribeVpcEndpointConnectionNotificationsResult>(
    {
      connectionNotificationSet: s.optional(s.array(s.lazy(() => connectionNotificationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        connectionNotificationSet: "ConnectionNotificationSet",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
