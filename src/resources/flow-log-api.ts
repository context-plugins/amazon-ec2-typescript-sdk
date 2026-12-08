import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateFlowLogsRequestSchema,
  type ActionCreateFlowLogsRequest,
} from "../models/action-create-flow-logs-request.js";
import {
  actionDeleteFlowLogsRequestSchema,
  type ActionDeleteFlowLogsRequest,
} from "../models/action-delete-flow-logs-request.js";
import {
  actionDescribeFlowLogsRequestSchema,
  type ActionDescribeFlowLogsRequest,
} from "../models/action-describe-flow-logs-request.js";
import type { Servers } from "../servers.js";

export class FlowLogApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Flow Logs
   *
   * @remarks
   * Creates one or more flow logs to capture information about IP traffic for a specific network
   * interface, subnet, or VPC. Flow log data for a monitored network interface is recorded as flow
   * log records, which are log events consisting of fields that describe the traffic flow. For more
   * information, see Flow log records in the Amazon VPC User Guide. When publishing to CloudWatch
   * Logs, flow log records are published to a log group, and each network interface has a unique
   * log stream in the log group. When publishing to Amazon S3, flow log records for all of the
   * monitored network interfaces are published to a single log file object that is stored in the
   * specified bucket. For more information, see VPC Flow Logs in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFlowLogs(
    request: FlowLogApi.CreateFlowLogsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateFlowLogs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateFlowLogsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Flow Logs
   *
   * @remarks
   * Deletes one or more flow logs.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFlowLogs(
    request: FlowLogApi.DeleteFlowLogsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteFlowLogs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteFlowLogsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Flow Logs
   *
   * @remarks
   * Describes one or more flow logs. To view the published flow log records, you must view the log
   * destination. For example, the CloudWatch Logs log group, the Amazon S3 bucket, or the Kinesis
   * Data Firehose delivery stream.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFlowLogs(
    request: FlowLogApi.DescribeFlowLogsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeFlowLogs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeFlowLogsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace FlowLogApi {
  export type CreateFlowLogsRequestParams = {
    body2: ActionCreateFlowLogsRequest;
  };

  export type DeleteFlowLogsRequestParams = {
    body2: ActionDeleteFlowLogsRequest;
  };

  export type DescribeFlowLogsRequestParams = {
    body2: ActionDescribeFlowLogsRequest;
  };
}
