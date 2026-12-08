import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCancelDeclarativePoliciesReportRequestSchema,
  type ActionCancelDeclarativePoliciesReportRequest,
} from "../models/action-cancel-declarative-policies-report-request.js";
import {
  actionDescribeDeclarativePoliciesReportsRequestSchema,
  type ActionDescribeDeclarativePoliciesReportsRequest,
} from "../models/action-describe-declarative-policies-reports-request.js";
import {
  actionStartDeclarativePoliciesReportRequestSchema,
  type ActionStartDeclarativePoliciesReportRequest,
} from "../models/action-start-declarative-policies-report-request.js";
import type { Servers } from "../servers.js";

export class DeclarativePoliciesReportApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Declarative Policies Report
   *
   * @remarks
   * Cancels the generation of an account status report. You can only cancel a report while it has
   * the running status. Reports with other statuses (complete, cancelled, or error) can't be
   * canceled. For more information, see Generating the account status report for declarative
   * policies in the Amazon Web Services Organizations User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelDeclarativePoliciesReport(
    request: DeclarativePoliciesReportApi.CancelDeclarativePoliciesReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelDeclarativePoliciesReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionCancelDeclarativePoliciesReportRequestSchema,
            },
          ],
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
   * Describe Declarative Policies Reports
   *
   * @remarks
   * Describes the metadata of an account status report, including the status of the report. To view
   * the full report, download it from the Amazon S3 bucket where it was saved. Reports are
   * accessible only when they have the complete status. Reports with other statuses (running,
   * cancelled, or error) are not available in the S3 bucket. For more information about downloading
   * objects from an S3 bucket, see Downloading objects in the Amazon Simple Storage Service User
   * Guide. For more information, see Generating the account status report for declarative policies
   * in the Amazon Web Services Organizations User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDeclarativePoliciesReports(
    request: DeclarativePoliciesReportApi.DescribeDeclarativePoliciesReportsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDeclarativePoliciesReports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeDeclarativePoliciesReportsRequestSchema,
            },
          ],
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
   * Start Declarative Policies Report
   *
   * @remarks
   * Generates an account status report. The report is generated asynchronously, and can take
   * several hours to complete. The report provides the current status of all attributes supported
   * by declarative policies for the accounts within the specified scope. The scope is determined by
   * the specified TargetId, which can represent an individual account, or all the accounts that
   * fall under the specified organizational unit (OU) or root (the entire Amazon Web Services
   * Organization). The report is saved to your specified S3 bucket, using the following path
   * structure (with the capitalized placeholders representing your specific values):
   * s3://AMZN-S3-DEMO-BUCKET/YOUR-OPTIONAL-S3-PREFIX/ec2_TARGETID_REPORTID_YYYYMMDDTHHMMZ.csv
   * Prerequisites for generating a report The StartDeclarativePoliciesReport API can only be called
   * by the management account or delegated administrators for the organization. An S3 bucket must
   * be available before generating the report (you can create a new one or use an existing one), it
   * must be in the same Region where the report generation request is made, and it must have an
   * appropriate bucket policy. For a sample S3 policy, see Sample Amazon S3 policy under Examples.
   * Truste
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startDeclarativePoliciesReport(
    request: DeclarativePoliciesReportApi.StartDeclarativePoliciesReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartDeclarativePoliciesReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionStartDeclarativePoliciesReportRequestSchema },
          ],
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

export namespace DeclarativePoliciesReportApi {
  export type CancelDeclarativePoliciesReportRequestParams = {
    body2: ActionCancelDeclarativePoliciesReportRequest;
  };

  export type DescribeDeclarativePoliciesReportsRequestParams = {
    body2: ActionDescribeDeclarativePoliciesReportsRequest;
  };

  export type StartDeclarativePoliciesReportRequestParams = {
    body2: ActionStartDeclarativePoliciesReportRequest;
  };
}
