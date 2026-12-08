import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationSchema, type Aggregation } from "./aggregation.js";
import {
  customTagKeyValueResponsePairSchema,
  type CustomTagKeyValueResponsePair,
} from "./custom-tag-key-value-response-pair.js";
import {
  healthCheckPathResponseObjectSchema,
  type HealthCheckPathResponseObject,
} from "./health-check-path-response-object.js";
import { ipScopeSchema, type IpScope } from "./ip-scope.js";
import { ipVersionSchema, type IpVersion } from "./ip-version.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import { tagSchema, type Tag } from "./tag.js";

export type ApplicationStatusCheckResponseObject = {
  /** The ID of the application status check. */
  applicationStatusCheckId?: string;
  /**
   * The aggregation setting for the application status check. When set to included, the result of
   * this check contributes to the instance-level application status. When set to excluded, the
   * check runs independently and does not affect the instance-level status.
   */
  aggregation?: Aggregation;
  /** The health check paths for the application status check. */
  healthCheckPaths?: HealthCheckPathResponseObject[];
  /** The protocol used for the health check. */
  protocol?: Protocol;
  /** The port used for the health check. */
  port?: number;
  /** The URL path used for the health check HTTP request. */
  path?: string;
  /**
   * The index of the network device used for the health check. The value is greater than or equal
   * to 0.
   */
  deviceIndex?: number;
  /** The IP version used for the health check. */
  ipVersion?: IpVersion;
  /** The IP scope used for the health check. */
  ipScope?: IpScope;
  /** The interval, in seconds, between health checks. Valid value: 60. */
  interval?: number;
  /** The amount of time, in seconds, to wait for a health check response. Valid values: 1 to 30. */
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
   * The comma-separated list of individual HTTP status codes or ranges that indicate a successful
   * health check response.
   */
  statusCodeMatcher?: string;
  /**
   * The number of seconds to wait before starting health checks after an instance is launched.
   * Valid values: 1 to 600.
   */
  initializationGracePeriodSeconds?: number;
  /** The date and time when the application status check was last updated. */
  lastUpdatedAt?: Date;
  /**
   * The tags associated with the application status check. Instances with these tags are
   * automatically monitored by this check.
   */
  targetTagAssociations?: CustomTagKeyValueResponsePair[];
  /** The tags assigned to the application status check. */
  tags?: Tag[];
  /** The date and time when the application status check was created. */
  creationTime?: Date;
  /** The date and time when the application status check was last modified. */
  modifyTime?: Date;
  /** The date and time when the application status check was deleted. */
  deletionTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationStatusCheckResponseObjectSchema: Schema<ApplicationStatusCheckResponseObject> =
  s.object<ApplicationStatusCheckResponseObject>(
    {
      applicationStatusCheckId: s.optional(s.string()),
      aggregation: s.optional(s.lazy(() => aggregationSchema)),
      healthCheckPaths: s.optional(s.array(s.lazy(() => healthCheckPathResponseObjectSchema))),
      protocol: s.optional(s.lazy(() => protocolSchema)),
      port: s.optional(s.int()),
      path: s.optional(s.string()),
      deviceIndex: s.optional(s.int()),
      ipVersion: s.optional(s.lazy(() => ipVersionSchema)),
      ipScope: s.optional(s.lazy(() => ipScopeSchema)),
      interval: s.optional(s.int()),
      timeout: s.optional(s.int()),
      failureThreshold: s.optional(s.int()),
      successThreshold: s.optional(s.int()),
      statusCodeMatcher: s.optional(s.string()),
      initializationGracePeriodSeconds: s.optional(s.int()),
      lastUpdatedAt: s.optional(s.dateTime()),
      targetTagAssociations: s.optional(s.array(s.lazy(() => customTagKeyValueResponsePairSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      creationTime: s.optional(s.dateTime()),
      modifyTime: s.optional(s.dateTime()),
      deletionTime: s.optional(s.dateTime()),
      _keysMap: {
        applicationStatusCheckId: "ApplicationStatusCheckId",
        aggregation: "Aggregation",
        healthCheckPaths: "HealthCheckPaths",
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
        lastUpdatedAt: "LastUpdatedAt",
        targetTagAssociations: "TargetTagAssociations",
        tags: "Tags",
        creationTime: "CreationTime",
        modifyTime: "ModifyTime",
        deletionTime: "DeletionTime",
      },
    },
    { additionalProperties: s.json() },
  );
