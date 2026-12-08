import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLogOptions = {
  /** Status of VPN tunnel logging feature. Default value is False. Valid values: True | False */
  logEnabled?: boolean;
  /** The Amazon Resource Name (ARN) of the CloudWatch log group to send logs to. */
  logGroupArn?: string;
  /** Configured log format. Default format is json. Valid values: json | text */
  logOutputFormat?: string;
  /**
   * Indicates whether Border Gateway Protocol (BGP) logging is enabled for the VPN connection.
   * Default value is False. Valid values: True | False
   */
  bgpLogEnabled?: boolean;
  /** The Amazon Resource Name (ARN) of the CloudWatch log group for BGP logs. */
  bgpLogGroupArn?: string;
  /**
   * The output format for BGP logs sent to CloudWatch. Default format is json. Valid values: json |
   * text
   */
  bgpLogOutputFormat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogOptionsSchema: Schema<CloudWatchLogOptions> = s.object<CloudWatchLogOptions>(
  {
    logEnabled: s.optional(s.boolean()),
    logGroupArn: s.optional(s.string()),
    logOutputFormat: s.optional(s.string()),
    bgpLogEnabled: s.optional(s.boolean()),
    bgpLogGroupArn: s.optional(s.string()),
    bgpLogOutputFormat: s.optional(s.string()),
    _keysMap: {
      logEnabled: "LogEnabled",
      logGroupArn: "LogGroupArn",
      logOutputFormat: "LogOutputFormat",
      bgpLogEnabled: "BgpLogEnabled",
      bgpLogGroupArn: "BgpLogGroupArn",
      bgpLogOutputFormat: "BgpLogOutputFormat",
    },
  },
  { additionalProperties: s.json() },
);
