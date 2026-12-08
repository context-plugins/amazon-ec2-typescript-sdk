import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateImageUsageReportRequestSchema,
  type ActionCreateImageUsageReportRequest,
} from "../models/action-create-image-usage-report-request.js";
import {
  actionDeleteImageUsageReportRequestSchema,
  type ActionDeleteImageUsageReportRequest,
} from "../models/action-delete-image-usage-report-request.js";
import {
  actionDescribeImageUsageReportsRequestSchema,
  type ActionDescribeImageUsageReportsRequest,
} from "../models/action-describe-image-usage-reports-request.js";
import type { Servers } from "../servers.js";

export class ImageUsageReportApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Image Usage Report
   *
   * @remarks
   * Creates a report that shows how your image is used across other Amazon Web Services accounts.
   * The report provides visibility into which accounts are using the specified image, and how many
   * resources (EC2 instances or launch templates) are referencing it. For more information, see
   * View your AMI usage in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createImageUsageReport(
    request: ImageUsageReportApi.CreateImageUsageReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateImageUsageReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateImageUsageReportRequestSchema }],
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
   * Delete Image Usage Report
   *
   * @remarks
   * Deletes the specified image usage report. For more information, see View your AMI usage in the
   * Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteImageUsageReport(
    request: ImageUsageReportApi.DeleteImageUsageReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteImageUsageReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteImageUsageReportRequestSchema }],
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
   * Describe Image Usage Reports
   *
   * @remarks
   * Describes the configuration and status of image usage reports, filtered by report IDs or image
   * IDs. For more information, see View your AMI usage in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImageUsageReports(
    request: ImageUsageReportApi.DescribeImageUsageReportsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeImageUsageReports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeImageUsageReportsRequestSchema },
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

export namespace ImageUsageReportApi {
  export type CreateImageUsageReportRequestParams = {
    body2: ActionCreateImageUsageReportRequest;
  };

  export type DeleteImageUsageReportRequestParams = {
    body2: ActionDeleteImageUsageReportRequest;
  };

  export type DescribeImageUsageReportsRequestParams = {
    body2: ActionDescribeImageUsageReportsRequest;
  };
}
