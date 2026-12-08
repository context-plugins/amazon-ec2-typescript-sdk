import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVpnConcentratorRequestSchema,
  type ActionCreateVpnConcentratorRequest,
} from "../models/action-create-vpn-concentrator-request.js";
import {
  actionDeleteVpnConcentratorRequestSchema,
  type ActionDeleteVpnConcentratorRequest,
} from "../models/action-delete-vpn-concentrator-request.js";
import {
  actionDescribeVpnConcentratorsRequestSchema,
  type ActionDescribeVpnConcentratorsRequest,
} from "../models/action-describe-vpn-concentrators-request.js";
import type { Servers } from "../servers.js";

export class VpnConcentratorApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpn Concentrator
   *
   * @remarks
   * Creates a VPN concentrator that aggregates multiple VPN connections to a transit gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpnConcentrator(
    request: VpnConcentratorApi.CreateVpnConcentratorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpnConcentrator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateVpnConcentratorRequestSchema }],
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
   * Delete Vpn Concentrator
   *
   * @remarks
   * Deletes the specified VPN concentrator.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpnConcentrator(
    request: VpnConcentratorApi.DeleteVpnConcentratorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpnConcentrator"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteVpnConcentratorRequestSchema }],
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
   * Describe Vpn Concentrators
   *
   * @remarks
   * Describes one or more of your VPN concentrators.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpnConcentrators(
    request: VpnConcentratorApi.DescribeVpnConcentratorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpnConcentrators"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeVpnConcentratorsRequestSchema },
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

export namespace VpnConcentratorApi {
  export type CreateVpnConcentratorRequestParams = {
    body2: ActionCreateVpnConcentratorRequest;
  };

  export type DeleteVpnConcentratorRequestParams = {
    body2: ActionDeleteVpnConcentratorRequest;
  };

  export type DescribeVpnConcentratorsRequestParams = {
    body2: ActionDescribeVpnConcentratorsRequest;
  };
}
