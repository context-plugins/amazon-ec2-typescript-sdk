import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateIpamByoasnRequestSchema,
  type ActionAssociateIpamByoasnRequest,
} from "../models/action-associate-ipam-byoasn-request.js";
import {
  actionDescribeIpamByoasnRequestSchema,
  type ActionDescribeIpamByoasnRequest,
} from "../models/action-describe-ipam-byoasn-request.js";
import {
  actionDisassociateIpamByoasnRequestSchema,
  type ActionDisassociateIpamByoasnRequest,
} from "../models/action-disassociate-ipam-byoasn-request.js";
import type { Servers } from "../servers.js";

export class IpamByoasn {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Ipam Byoasn
   *
   * @remarks
   * Associates your Autonomous System Number (ASN) with a BYOIP CIDR that you own in the same
   * Amazon Web Services Region. For more information, see Tutorial: Bring your ASN to IPAM in the
   * Amazon VPC IPAM guide. After the association succeeds, the ASN is eligible for advertisement.
   * You can view the association with DescribeByoipCidrs. You can advertise the CIDR with
   * AdvertiseByoipCidr.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateIpamByoasn(
    request: IpamByoasn.AssociateIpamByoasnRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateIpamByoasn"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssociateIpamByoasnRequestSchema }],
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
   * Describe Ipam Byoasn
   *
   * @remarks
   * Describes your Autonomous System Numbers (ASNs), their provisioning statuses, and the BYOIP
   * CIDRs with which they are associated. For more information, see Tutorial: Bring your ASN to
   * IPAM in the Amazon VPC IPAM guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamByoasn(
    request: IpamByoasn.DescribeIpamByoasnRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamByoasn"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeIpamByoasnRequestSchema }],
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
   * Disassociate Ipam Byoasn
   *
   * @remarks
   * Remove the association between your Autonomous System Number (ASN) and your BYOIP CIDR. You may
   * want to use this action to disassociate an ASN from a CIDR or if you want to swap ASNs. For
   * more information, see Tutorial: Bring your ASN to IPAM in the Amazon VPC IPAM guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateIpamByoasn(
    request: IpamByoasn.DisassociateIpamByoasnRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateIpamByoasn"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisassociateIpamByoasnRequestSchema }],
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

export namespace IpamByoasn {
  export type AssociateIpamByoasnRequestParams = {
    body2: ActionAssociateIpamByoasnRequest;
  };

  export type DescribeIpamByoasnRequestParams = {
    body2: ActionDescribeIpamByoasnRequest;
  };

  export type DisassociateIpamByoasnRequestParams = {
    body2: ActionDisassociateIpamByoasnRequest;
  };
}
