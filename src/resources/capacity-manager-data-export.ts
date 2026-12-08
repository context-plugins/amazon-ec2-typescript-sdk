import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateCapacityManagerDataExportRequestSchema,
  type ActionCreateCapacityManagerDataExportRequest,
} from "../models/action-create-capacity-manager-data-export-request.js";
import {
  actionDeleteCapacityManagerDataExportRequestSchema,
  type ActionDeleteCapacityManagerDataExportRequest,
} from "../models/action-delete-capacity-manager-data-export-request.js";
import {
  actionDescribeCapacityManagerDataExportsRequestSchema,
  type ActionDescribeCapacityManagerDataExportsRequest,
} from "../models/action-describe-capacity-manager-data-exports-request.js";
import type { Servers } from "../servers.js";

export class CapacityManagerDataExport {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Capacity Manager Data Export
   *
   * @remarks
   * Creates a new data export configuration for EC2 Capacity Manager. This allows you to
   * automatically export capacity usage data to an S3 bucket on a scheduled basis. The exported
   * data includes metrics for On-Demand, Spot, and Capacity Reservations usage across your
   * organization.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCapacityManagerDataExport(
    request: CapacityManagerDataExport.CreateCapacityManagerDataExportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCapacityManagerDataExport"),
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
              schema: actionCreateCapacityManagerDataExportRequestSchema,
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
   * Delete Capacity Manager Data Export
   *
   * @remarks
   * Deletes an existing Capacity Manager data export configuration. This stops future scheduled
   * exports but does not delete previously exported files from S3.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCapacityManagerDataExport(
    request: CapacityManagerDataExport.DeleteCapacityManagerDataExportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteCapacityManagerDataExport"),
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
              schema: actionDeleteCapacityManagerDataExportRequestSchema,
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
   * Describe Capacity Manager Data Exports
   *
   * @remarks
   * Describes one or more Capacity Manager data export configurations. Returns information about
   * export settings, delivery status, and recent export activity.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCapacityManagerDataExports(
    request: CapacityManagerDataExport.DescribeCapacityManagerDataExportsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityManagerDataExports"),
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
              schema: actionDescribeCapacityManagerDataExportsRequestSchema,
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
}

export namespace CapacityManagerDataExport {
  export type CreateCapacityManagerDataExportRequestParams = {
    body2: ActionCreateCapacityManagerDataExportRequest;
  };

  export type DeleteCapacityManagerDataExportRequestParams = {
    body2: ActionDeleteCapacityManagerDataExportRequest;
  };

  export type DescribeCapacityManagerDataExportsRequestParams = {
    body2: ActionDescribeCapacityManagerDataExportsRequest;
  };
}
