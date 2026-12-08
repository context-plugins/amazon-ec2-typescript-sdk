import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAllocateAddressRequestSchema,
  type ActionAllocateAddressRequest,
} from "../models/action-allocate-address-request.js";
import {
  actionAssociateAddressRequestSchema,
  type ActionAssociateAddressRequest,
} from "../models/action-associate-address-request.js";
import {
  actionReleaseAddressRequestSchema,
  type ActionReleaseAddressRequest,
} from "../models/action-release-address-request.js";
import type { Servers } from "../servers.js";

export class ElasticIps {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Allocate Address
   *
   * @remarks
   * Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the
   * Elastic IP address you can associate it with an instance or network interface. After you
   * release an Elastic IP address, it is released to the IP address pool and can be allocated to a
   * different Amazon Web Services account. You can allocate an Elastic IP address from one of the
   * following address pools: Amazon's pool of IPv4 addresses Public IPv4 address range that you own
   * and bring to your Amazon Web Services account using Bring Your Own IP Addresses (BYOIP) An IPv4
   * IPAM pool with an Amazon-provided or BYOIP public IPv4 address range IPv4 addresses from your
   * on-premises network made available for use with an Outpost using a customer-owned IP address
   * pool (CoIP pool) For more information, see Elastic IP Addresses in the Amazon EC2 User Guide.
   * If you release an Elastic IP address, you might be able to recover it. You cannot recover an
   * Elastic IP address that you released after it is allocated to another Amazon Web Services
   * account. To attempt to recover an Elastic IP address that you released, specify it in this
   * operation. You can allocate a carrier IP address which is a public IP address from
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  allocateAddress(
    request: ElasticIps.AllocateAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AllocateAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAllocateAddressRequestSchema }],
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
   * Associate Address
   *
   * @remarks
   * Associates an Elastic IP address, or carrier IP address (for instances that are in subnets in
   * Wavelength Zones) with an instance or a network interface. Before you can use an Elastic IP
   * address, you must allocate it to your account. If the Elastic IP address is already associated
   * with a different instance, it is disassociated from that instance and associated with the
   * specified instance. If you associate an Elastic IP address with an instance that has an
   * existing Elastic IP address, the existing address is disassociated from the instance, but
   * remains allocated to your account. [Subnets in Wavelength Zones] You can associate an IP
   * address from the telecommunication carrier to the instance or network interface. You cannot
   * associate an Elastic IP address with an interface in a different network border group. This is
   * an idempotent operation. If you perform the operation more than once, Amazon EC2 doesn't return
   * an error, and you may be charged for each time the Elastic IP address is remapped to the same
   * instance. For more information, see the Elastic IP Addresses section of Amazon EC2 Pricing.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateAddress(
    request: ElasticIps.AssociateAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssociateAddressRequestSchema }],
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
   * Release Address
   *
   * @remarks
   * Releases the specified Elastic IP address. [Default VPC] Releasing an Elastic IP address
   * automatically disassociates it from any instance that it's associated with. Alternatively, you
   * can disassociate an Elastic IP address without releasing it. [Nondefault VPC] You must
   * disassociate the Elastic IP address before you can release it. Otherwise, Amazon EC2 returns an
   * error (InvalidIPAddress.InUse). After releasing an Elastic IP address, it is released to the IP
   * address pool. Be sure to update your DNS records and any servers or devices that communicate
   * with the address. If you attempt to release an Elastic IP address that you already released,
   * you'll get an AuthFailure error if the address is already allocated to another Amazon Web
   * Services account. After you release an Elastic IP address, you might be able to recover it. For
   * more information, see Release an Elastic IP address.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  releaseAddress(
    request: ElasticIps.ReleaseAddressRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ReleaseAddress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionReleaseAddressRequestSchema }],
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

export namespace ElasticIps {
  export type AllocateAddressRequestParams = {
    body2: ActionAllocateAddressRequest;
  };

  export type AssociateAddressRequestParams = {
    body2: ActionAssociateAddressRequest;
  };

  export type ReleaseAddressRequestParams = {
    body2: ActionReleaseAddressRequest;
  };
}
