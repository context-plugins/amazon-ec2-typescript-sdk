import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateNetworkInterfacePermissionRequestSchema,
  type ActionCreateNetworkInterfacePermissionRequest,
} from "../models/action-create-network-interface-permission-request.js";
import {
  actionDeleteNetworkInterfacePermissionRequestSchema,
  type ActionDeleteNetworkInterfacePermissionRequest,
} from "../models/action-delete-network-interface-permission-request.js";
import {
  actionDescribeNetworkInterfacePermissionsRequestSchema,
  type ActionDescribeNetworkInterfacePermissionsRequest,
} from "../models/action-describe-network-interface-permissions-request.js";
import type { Servers } from "../servers.js";

export class NetworkInterfacePermissionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Network Interface Permission
   *
   * @remarks
   * Grants an Amazon Web Services-authorized account permission to attach the specified network
   * interface to an instance in their account. You can grant permission to a single Amazon Web
   * Services account only, and only one account at a time.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNetworkInterfacePermission(
    request: NetworkInterfacePermissionApi.CreateNetworkInterfacePermissionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateNetworkInterfacePermission"),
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
              schema: actionCreateNetworkInterfacePermissionRequestSchema,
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
   * Delete Network Interface Permission
   *
   * @remarks
   * Deletes a permission for a network interface. By default, you cannot delete the permission if
   * the account for which you're removing the permission has attached the network interface to an
   * instance. However, you can force delete the permission, regardless of any attachment.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkInterfacePermission(
    request: NetworkInterfacePermissionApi.DeleteNetworkInterfacePermissionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNetworkInterfacePermission"),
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
              schema: actionDeleteNetworkInterfacePermissionRequestSchema,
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
   * Describe Network Interface Permissions
   *
   * @remarks
   * Describes the permissions for your network interfaces.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNetworkInterfacePermissions(
    request: NetworkInterfacePermissionApi.DescribeNetworkInterfacePermissionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNetworkInterfacePermissions"),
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
              schema: actionDescribeNetworkInterfacePermissionsRequestSchema,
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

export namespace NetworkInterfacePermissionApi {
  export type CreateNetworkInterfacePermissionRequestParams = {
    body2: ActionCreateNetworkInterfacePermissionRequest;
  };

  export type DeleteNetworkInterfacePermissionRequestParams = {
    body2: ActionDeleteNetworkInterfacePermissionRequest;
  };

  export type DescribeNetworkInterfacePermissionsRequestParams = {
    body2: ActionDescribeNetworkInterfacePermissionsRequest;
  };
}
