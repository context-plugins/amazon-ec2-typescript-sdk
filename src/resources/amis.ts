import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateImageRequestSchema,
  type ActionCreateImageRequest,
} from "../models/action-create-image-request.js";
import {
  actionDeregisterImageRequestSchema,
  type ActionDeregisterImageRequest,
} from "../models/action-deregister-image-request.js";
import {
  actionDescribeImagesRequestSchema,
  type ActionDescribeImagesRequest,
} from "../models/action-describe-images-request.js";
import type { Servers } from "../servers.js";

export class Amis {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Image
   *
   * @remarks
   * Creates an Amazon EBS-backed AMI from an Amazon EBS-backed instance that is either running or
   * stopped. If you customized your instance with instance store volumes or Amazon EBS volumes in
   * addition to the root device volume, the new AMI contains block device mapping information for
   * those volumes. When you launch an instance from this new AMI, the instance automatically
   * launches with those additional volumes. The location of the source instance determines where
   * you can create the snapshots of the AMI: If the source instance is in a Region, you must create
   * the snapshots in the same Region as the instance. If the source instance is in a Local Zone,
   * you can create the snapshots in the same Local Zone or in its parent Region. If the source
   * instance is on an Outpost that supports local snapshots, you can create the snapshots on the
   * same Outpost or in the parent Region of that Outpost. In this case, you must use the
   * SnapshotLocation parameter to specify where to create the snapshots. For more information, see
   * Create an Amazon EBS-backed AMI in the Amazon Elastic Compute Cloud User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createImage(
    request: Amis.CreateImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateImageRequestSchema }],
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
   * Deregister Image
   *
   * @remarks
   * Deregisters the specified AMI. A deregistered AMI can't be used to launch new instances. If a
   * deregistered EBS-backed AMI matches a Recycle Bin retention rule, it moves to the Recycle Bin
   * for the specified retention period. It can be restored before its retention period expires,
   * after which it is permanently deleted. If the deregistered AMI doesn't match a retention rule,
   * it is permanently deleted immediately. For more information, see Recover deleted Amazon EBS
   * snapshots and EBS-backed AMIs with Recycle Bin in the Amazon EBS User Guide. When deregistering
   * an EBS-backed AMI, you can optionally delete its associated snapshots at the same time.
   * However, if a snapshot is associated with multiple AMIs, it won't be deleted even if specified
   * for deletion, although the AMI will still be deregistered. Deregistering an AMI does not delete
   * the following: Instances already launched from the AMI. You'll continue to incur usage costs
   * for the instances until you terminate them. For EBS-backed AMIs: Snapshots that are associated
   * with multiple AMIs. You'll continue to incur snapshot storage costs. For instance store-backed
   * AMIs: The files uploaded to Amazon S3 during AMI creation. You'll continue
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterImage(
    request: Amis.DeregisterImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeregisterImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeregisterImageRequestSchema }],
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
   * Describe Images
   *
   * @remarks
   * Describes the specified images (AMIs, AKIs, and ARIs) available to you or all of the images
   * available to you. The images available to you include public images, private images that you
   * own, and private images owned by other Amazon Web Services accounts for which you have explicit
   * launch permissions. Recently deregistered images appear in the returned results for a short
   * interval and then return empty results. After all instances that reference a deregistered AMI
   * are terminated, specifying the ID of the image will eventually return an error indicating that
   * the AMI ID cannot be found. When Allowed AMIs is set to enabled, only allowed images are
   * returned in the results, with the imageAllowed field set to true for each image. In audit-mode,
   * the imageAllowed field is set to true for images that meet the account's Allowed AMIs criteria,
   * and false for images that don't meet the criteria. For more information, see Allowed AMIs. The
   * Amazon EC2 API follows an eventual consistency model. This means that the result of an API
   * command you run that creates or modifies resources might not be immediately available to all
   * subsequent commands you run. For guidance on how to manage eventual consistenc
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImages(
    request: Amis.DescribeImagesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeImages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeImagesRequestSchema }],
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

export namespace Amis {
  export type CreateImageRequestParams = {
    body2: ActionCreateImageRequest;
  };

  export type DeregisterImageRequestParams = {
    body2: ActionDeregisterImageRequest;
  };

  export type DescribeImagesRequestParams = {
    body2: ActionDescribeImagesRequest;
  };
}
