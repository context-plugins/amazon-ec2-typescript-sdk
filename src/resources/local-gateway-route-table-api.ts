import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLocalGatewayRouteTableRequestSchema,
  type ActionCreateLocalGatewayRouteTableRequest,
} from "../models/action-create-local-gateway-route-table-request.js";
import {
  actionDeleteLocalGatewayRouteTableRequestSchema,
  type ActionDeleteLocalGatewayRouteTableRequest,
} from "../models/action-delete-local-gateway-route-table-request.js";
import {
  actionDescribeLocalGatewayRouteTablesRequestSchema,
  type ActionDescribeLocalGatewayRouteTablesRequest,
} from "../models/action-describe-local-gateway-route-tables-request.js";
import type { Servers } from "../servers.js";

export class LocalGatewayRouteTableApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Local Gateway Route Table
   *
   * @remarks
   * Creates a local gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLocalGatewayRouteTable(
    request: LocalGatewayRouteTableApi.CreateLocalGatewayRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLocalGatewayRouteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateLocalGatewayRouteTableRequestSchema },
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
   * Delete Local Gateway Route Table
   *
   * @remarks
   * Deletes a local gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLocalGatewayRouteTable(
    request: LocalGatewayRouteTableApi.DeleteLocalGatewayRouteTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLocalGatewayRouteTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteLocalGatewayRouteTableRequestSchema },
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
   * Describe Local Gateway Route Tables
   *
   * @remarks
   * Describes one or more local gateway route tables. By default, all local gateway route tables
   * are described. Alternatively, you can filter the results.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLocalGatewayRouteTables(
    request: LocalGatewayRouteTableApi.DescribeLocalGatewayRouteTablesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLocalGatewayRouteTables"),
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
              schema: actionDescribeLocalGatewayRouteTablesRequestSchema,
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

export namespace LocalGatewayRouteTableApi {
  export type CreateLocalGatewayRouteTableRequestParams = {
    body2: ActionCreateLocalGatewayRouteTableRequest;
  };

  export type DeleteLocalGatewayRouteTableRequestParams = {
    body2: ActionDeleteLocalGatewayRouteTableRequest;
  };

  export type DescribeLocalGatewayRouteTablesRequestParams = {
    body2: ActionDescribeLocalGatewayRouteTablesRequest;
  };
}
