import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationVariantYksfddSchema,
  type AggregationVariantYksfdd,
} from "./aggregation-variant-yksfdd.js";
import {
  healthCheckPathRequestObjectSchema,
  type HealthCheckPathRequestObject,
} from "./health-check-path-request-object.js";
import { ipScopeVariantVbewfqSchema, type IpScopeVariantVbewfq } from "./ip-scope-variant-vbewfq.js";
import { ipVersionVariantVkwvrtSchema, type IpVersionVariantVkwvrt } from "./ip-version-variant-vkwvrt.js";
import { protocolVariantPylpxmSchema, type ProtocolVariantPylpxm } from "./protocol-variant-pylpxm.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateApplicationStatusCheckRequest = {
  /** @default "CreateApplicationStatusCheck" */
  action?: "CreateApplicationStatusCheck";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The health check paths to use for the application status check. Health check paths define the
   * network path from a source subnet to one or more destination subnets for cross-Availability
   * Zone or Availability Zone to Local Zone health checking. If omitted, health checks are
   * performed in the same subnet as the instance.
   */
  healthCheckPaths?: HealthCheckPathRequestObject[];
  /**
   * The aggregation setting for the application status check. When set to included, the result of
   * this check contributes to the instance-level application status reported by
   * DescribeApplicationStatus. When set to excluded, the check runs independently and does not
   * affect the instance-level status. Valid values: included | excluded.
   */
  aggregation?: AggregationVariantYksfdd;
  /** The protocol to use for the health check. Valid values: http | https. */
  protocol: ProtocolVariantPylpxm;
  /** The port to use for the health check. Valid values: 1 to 65535. */
  port: number;
  /** The URL path to use for the health check HTTP request (for example, /health or /status). */
  path?: string;
  /**
   * The index of the network device to use for the health check. The value must be greater than or
   * equal to 0.
   */
  deviceIndex?: number;
  /** The IP version to use for the health check. Valid values: ipv4 and ipv6. */
  ipVersion?: IpVersionVariantVkwvrt;
  /** The IP scope to use for the health check. Valid value: private. */
  ipScope?: IpScopeVariantVbewfq;
  /** The interval, in seconds, between health checks. Valid value: 60. */
  interval?: number;
  /**
   * The amount of time, in seconds, to wait for a health check response before considering it
   * failed. Valid values: 1 to 30. The value must be less than Interval.
   */
  timeout?: number;
  /**
   * The number of consecutive failed health checks before the application status is considered
   * impaired. The value must be greater than 0.
   */
  failureThreshold?: number;
  /**
   * The number of consecutive successful health checks before the application status is considered
   * healthy. The value must be greater than 0.
   */
  successThreshold?: number;
  /**
   * The HTTP status codes that indicate a successful health check response. Specify a
   * comma-separated list of individual status codes or ranges, for example, 200,202,300-399. For a
   * range, the first value must be less than the second value. Maximum length: 64 characters.
   * Default: 200.
   */
  statusCodeMatcher?: string;
  /**
   * The number of seconds to wait before starting health checks after an instance is launched.
   * Valid values: 1 to 600.
   */
  initializationGracePeriodSeconds?: number;
  /** The tags to apply to the application status check. */
  tagSpecifications?: TagSpecification[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no
   * more than one time. If you retry a request with the same token, the service ignores the request
   * but does not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateApplicationStatusCheckRequestSchema: Schema<ActionCreateApplicationStatusCheckRequest> =
  s.object<ActionCreateApplicationStatusCheckRequest>(
    {
      action: s.defaulted(s.literal("CreateApplicationStatusCheck"), "CreateApplicationStatusCheck"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      healthCheckPaths: s.optional(s.array(s.lazy(() => healthCheckPathRequestObjectSchema))),
      aggregation: s.optional(s.lazy(() => aggregationVariantYksfddSchema)),
      protocol: protocolVariantPylpxmSchema,
      port: s.int(),
      path: s.optional(s.string()),
      deviceIndex: s.optional(s.int()),
      ipVersion: s.optional(s.lazy(() => ipVersionVariantVkwvrtSchema)),
      ipScope: s.optional(s.lazy(() => ipScopeVariantVbewfqSchema)),
      interval: s.optional(s.int()),
      timeout: s.optional(s.int()),
      failureThreshold: s.optional(s.int()),
      successThreshold: s.optional(s.int()),
      statusCodeMatcher: s.optional(s.string()),
      initializationGracePeriodSeconds: s.optional(s.int()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        healthCheckPaths: "HealthCheckPaths",
        aggregation: "Aggregation",
        protocol: "Protocol",
        port: "Port",
        path: "Path",
        deviceIndex: "DeviceIndex",
        ipVersion: "IpVersion",
        ipScope: "IpScope",
        interval: "Interval",
        timeout: "Timeout",
        failureThreshold: "FailureThreshold",
        successThreshold: "SuccessThreshold",
        statusCodeMatcher: "StatusCodeMatcher",
        initializationGracePeriodSeconds: "InitializationGracePeriodSeconds",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
