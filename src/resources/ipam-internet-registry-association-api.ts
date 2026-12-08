import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateIpamInternetRegistryAssociationRequestSchema,
  type ActionCreateIpamInternetRegistryAssociationRequest,
} from "../models/action-create-ipam-internet-registry-association-request.js";
import {
  actionDeleteIpamInternetRegistryAssociationRequestSchema,
  type ActionDeleteIpamInternetRegistryAssociationRequest,
} from "../models/action-delete-ipam-internet-registry-association-request.js";
import {
  actionDescribeIpamInternetRegistryAssociationsRequestSchema,
  type ActionDescribeIpamInternetRegistryAssociationsRequest,
} from "../models/action-describe-ipam-internet-registry-associations-request.js";
import {
  actionEnableIpamInternetRegistryAssociationRequestSchema,
  type ActionEnableIpamInternetRegistryAssociationRequest,
} from "../models/action-enable-ipam-internet-registry-association-request.js";
import type { Servers } from "../servers.js";

export class IpamInternetRegistryAssociationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ipam Internet Registry Association
   *
   * @remarks
   * Creates an association between an IPAM and a Regional Internet Registry (RIR) for Resource
   * Public Key Infrastructure (RPKI) management. You can use this association to create Route
   * Origin Authorizations (ROAs) for IP address prefixes registered with the internet registry.
   * Your IPAM must be in the Advanced tier to use this feature.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamInternetRegistryAssociation(
    request: IpamInternetRegistryAssociationApi.CreateIpamInternetRegistryAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamInternetRegistryAssociation"),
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
              schema: actionCreateIpamInternetRegistryAssociationRequestSchema,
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
   * Delete Ipam Internet Registry Association
   *
   * @remarks
   * Deletes an IPAM internet registry association. Before deleting, you must remove all routing
   * policy registrations associated with the internet registry.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIpamInternetRegistryAssociation(
    request: IpamInternetRegistryAssociationApi.DeleteIpamInternetRegistryAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamInternetRegistryAssociation"),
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
              schema: actionDeleteIpamInternetRegistryAssociationRequestSchema,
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
   * Describe Ipam Internet Registry Associations
   *
   * @remarks
   * Describes one or more IPAM internet registry associations. We recommend using pagination to
   * ensure that the operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamInternetRegistryAssociations(
    request: IpamInternetRegistryAssociationApi.DescribeIpamInternetRegistryAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamInternetRegistryAssociations"),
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
              schema: actionDescribeIpamInternetRegistryAssociationsRequestSchema,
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
   * Enable Ipam Internet Registry Association
   *
   * @remarks
   * Enables Resource Public Key Infrastructure (RPKI) on an existing IPAM internet registry
   * association by providing BGP Public Key Infrastructure (BPKI) certificate details. After
   * enabling, you can create Route Origin Authorizations (ROAs) for prefixes registered with the
   * internet registry.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableIpamInternetRegistryAssociation(
    request: IpamInternetRegistryAssociationApi.EnableIpamInternetRegistryAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableIpamInternetRegistryAssociation"),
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
              schema: actionEnableIpamInternetRegistryAssociationRequestSchema,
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

export namespace IpamInternetRegistryAssociationApi {
  export type CreateIpamInternetRegistryAssociationRequestParams = {
    body2: ActionCreateIpamInternetRegistryAssociationRequest;
  };

  export type DeleteIpamInternetRegistryAssociationRequestParams = {
    body2: ActionDeleteIpamInternetRegistryAssociationRequest;
  };

  export type DescribeIpamInternetRegistryAssociationsRequestParams = {
    body2: ActionDescribeIpamInternetRegistryAssociationsRequest;
  };

  export type EnableIpamInternetRegistryAssociationRequestParams = {
    body2: ActionEnableIpamInternetRegistryAssociationRequest;
  };
}
