import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptTransitGatewayClientVpnAttachmentRequestSchema,
  type ActionAcceptTransitGatewayClientVpnAttachmentRequest,
} from "../models/action-accept-transit-gateway-client-vpn-attachment-request.js";
import {
  actionDeleteTransitGatewayClientVpnAttachmentRequestSchema,
  type ActionDeleteTransitGatewayClientVpnAttachmentRequest,
} from "../models/action-delete-transit-gateway-client-vpn-attachment-request.js";
import {
  actionRejectTransitGatewayClientVpnAttachmentRequestSchema,
  type ActionRejectTransitGatewayClientVpnAttachmentRequest,
} from "../models/action-reject-transit-gateway-client-vpn-attachment-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayClientVpnAttachmentApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Transit Gateway Client Vpn Attachment
   *
   * @remarks
   * Accepts a Transit Gateway attachment request for a Client VPN endpoint. The Transit Gateway
   * owner must accept the attachment request before the Client VPN endpoint can route traffic
   * through the Transit Gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptTransitGatewayClientVpnAttachment(
    request: TransitGatewayClientVpnAttachmentApi.AcceptTransitGatewayClientVpnAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptTransitGatewayClientVpnAttachment"),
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
              schema: actionAcceptTransitGatewayClientVpnAttachmentRequestSchema,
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
   * Delete Transit Gateway Client Vpn Attachment
   *
   * @remarks
   * Deletes a Transit Gateway attachment for a Client VPN endpoint. The Transit Gateway owner can
   * delete the attachment to remove the association between the Client VPN endpoint and the Transit
   * Gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayClientVpnAttachment(
    request: TransitGatewayClientVpnAttachmentApi.DeleteTransitGatewayClientVpnAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayClientVpnAttachment"),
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
              schema: actionDeleteTransitGatewayClientVpnAttachmentRequestSchema,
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
   * Reject Transit Gateway Client Vpn Attachment
   *
   * @remarks
   * Rejects a Transit Gateway attachment request for a Client VPN endpoint. The Transit Gateway
   * owner can reject the attachment request to prevent the Client VPN endpoint from routing traffic
   * through the Transit Gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectTransitGatewayClientVpnAttachment(
    request: TransitGatewayClientVpnAttachmentApi.RejectTransitGatewayClientVpnAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RejectTransitGatewayClientVpnAttachment"),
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
              schema: actionRejectTransitGatewayClientVpnAttachmentRequestSchema,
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

export namespace TransitGatewayClientVpnAttachmentApi {
  export type AcceptTransitGatewayClientVpnAttachmentRequestParams = {
    body2: ActionAcceptTransitGatewayClientVpnAttachmentRequest;
  };

  export type DeleteTransitGatewayClientVpnAttachmentRequestParams = {
    body2: ActionDeleteTransitGatewayClientVpnAttachmentRequest;
  };

  export type RejectTransitGatewayClientVpnAttachmentRequestParams = {
    body2: ActionRejectTransitGatewayClientVpnAttachmentRequest;
  };
}
