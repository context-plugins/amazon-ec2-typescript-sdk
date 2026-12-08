import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionBatchModifyIpamRoutingPolicyRegistrationsRequestSchema,
  type ActionBatchModifyIpamRoutingPolicyRegistrationsRequest,
} from "../models/action-batch-modify-ipam-routing-policy-registrations-request.js";
import {
  actionCreateIpamRoutingPolicyRegistrationRequestSchema,
  type ActionCreateIpamRoutingPolicyRegistrationRequest,
} from "../models/action-create-ipam-routing-policy-registration-request.js";
import {
  actionDeleteIpamRoutingPolicyRegistrationRequestSchema,
  type ActionDeleteIpamRoutingPolicyRegistrationRequest,
} from "../models/action-delete-ipam-routing-policy-registration-request.js";
import {
  actionGetIpamRoutingPolicyRegistrationsRequestSchema,
  type ActionGetIpamRoutingPolicyRegistrationsRequest,
} from "../models/action-get-ipam-routing-policy-registrations-request.js";
import {
  actionModifyIpamRoutingPolicyRegistrationRequestSchema,
  type ActionModifyIpamRoutingPolicyRegistrationRequest,
} from "../models/action-modify-ipam-routing-policy-registration-request.js";
import type { Servers } from "../servers.js";

export class IpamRoutingPolicyRegistrationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Modify Ipam Routing Policy Registrations
   *
   * @remarks
   * Modifies multiple routing policy registrations in a single operation. You can create, update,
   * or delete Route Origin Authorizations (ROAs) in batch.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchModifyIpamRoutingPolicyRegistrations(
    request: IpamRoutingPolicyRegistrationApi.BatchModifyIpamRoutingPolicyRegistrationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=BatchModifyIpamRoutingPolicyRegistrations"),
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
              schema: actionBatchModifyIpamRoutingPolicyRegistrationsRequestSchema,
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
   * Create Ipam Routing Policy Registration
   *
   * @remarks
   * Creates a routing policy registration and publishes Route Origin Authorizations (ROAs) to the
   * RPKI for the specified CIDR prefix and ASNs.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamRoutingPolicyRegistration(
    request: IpamRoutingPolicyRegistrationApi.CreateIpamRoutingPolicyRegistrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamRoutingPolicyRegistration"),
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
              schema: actionCreateIpamRoutingPolicyRegistrationRequestSchema,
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
   * Delete Ipam Routing Policy Registration
   *
   * @remarks
   * Deletes a routing policy registration for a specified CIDR prefix.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIpamRoutingPolicyRegistration(
    request: IpamRoutingPolicyRegistrationApi.DeleteIpamRoutingPolicyRegistrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamRoutingPolicyRegistration"),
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
              schema: actionDeleteIpamRoutingPolicyRegistrationRequestSchema,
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
   * Get Ipam Routing Policy Registrations
   *
   * @remarks
   * Retrieves routing policy registrations for an IPAM internet registry association. Each
   * registration represents a Route Origin Authorization (ROA) that has been created or is pending
   * publication to the RPKI. We recommend using pagination to ensure that the operation returns
   * quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIpamRoutingPolicyRegistrations(
    request: IpamRoutingPolicyRegistrationApi.GetIpamRoutingPolicyRegistrationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetIpamRoutingPolicyRegistrations"),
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
              schema: actionGetIpamRoutingPolicyRegistrationsRequestSchema,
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
   * Modify Ipam Routing Policy Registration
   *
   * @remarks
   * Modifies an existing routing policy registration. You can update the authorized ASNs, maximum
   * prefix length, and other properties of a Route Origin Authorization (ROA).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIpamRoutingPolicyRegistration(
    request: IpamRoutingPolicyRegistrationApi.ModifyIpamRoutingPolicyRegistrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamRoutingPolicyRegistration"),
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
              schema: actionModifyIpamRoutingPolicyRegistrationRequestSchema,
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

export namespace IpamRoutingPolicyRegistrationApi {
  export type BatchModifyIpamRoutingPolicyRegistrationsRequestParams = {
    body2: ActionBatchModifyIpamRoutingPolicyRegistrationsRequest;
  };

  export type CreateIpamRoutingPolicyRegistrationRequestParams = {
    body2: ActionCreateIpamRoutingPolicyRegistrationRequest;
  };

  export type DeleteIpamRoutingPolicyRegistrationRequestParams = {
    body2: ActionDeleteIpamRoutingPolicyRegistrationRequest;
  };

  export type GetIpamRoutingPolicyRegistrationsRequestParams = {
    body2: ActionGetIpamRoutingPolicyRegistrationsRequest;
  };

  export type ModifyIpamRoutingPolicyRegistrationRequestParams = {
    body2: ActionModifyIpamRoutingPolicyRegistrationRequest;
  };
}
