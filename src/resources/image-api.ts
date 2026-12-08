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
import {
  actionDisableImageRequestSchema,
  type ActionDisableImageRequest,
} from "../models/action-disable-image-request.js";
import {
  actionEnableImageRequestSchema,
  type ActionEnableImageRequest,
} from "../models/action-enable-image-request.js";
import {
  actionExportImageRequestSchema,
  type ActionExportImageRequest,
} from "../models/action-export-image-request.js";
import {
  actionImportImageRequestSchema,
  type ActionImportImageRequest,
} from "../models/action-import-image-request.js";
import {
  actionListImagesInRecycleBinRequestSchema,
  type ActionListImagesInRecycleBinRequest,
} from "../models/action-list-images-in-recycle-bin-request.js";
import {
  actionRegisterImageRequestSchema,
  type ActionRegisterImageRequest,
} from "../models/action-register-image-request.js";
import {
  actionRestoreImageFromRecycleBinRequestSchema,
  type ActionRestoreImageFromRecycleBinRequest,
} from "../models/action-restore-image-from-recycle-bin-request.js";
import type { Servers } from "../servers.js";

export class ImageApi {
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
  createImage2(
    request: ImageApi.CreateImage2Request,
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
  deregisterImage2(
    request: ImageApi.DeregisterImage2Request,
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
  describeImages2(
    request: ImageApi.DescribeImages2Request,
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

  /**
   * Disable Image
   *
   * @remarks
   * Sets the AMI state to disabled and removes all launch permissions from the AMI. A disabled AMI
   * can't be used for instance launches. A disabled AMI can't be shared. If an AMI was public or
   * previously shared, it is made private. If an AMI was shared with an Amazon Web Services
   * account, organization, or Organizational Unit, they lose access to the disabled AMI. A disabled
   * AMI does not appear in DescribeImages API calls by default. Only the AMI owner can disable an
   * AMI. You can re-enable a disabled AMI using EnableImage. For more information, see Disable an
   * AMI in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableImage(
    request: ImageApi.DisableImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisableImageRequestSchema }],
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
   * Enable Image
   *
   * @remarks
   * Re-enables a disabled AMI. The re-enabled AMI is marked as available and can be used for
   * instance launches, appears in describe operations, and can be shared. Amazon Web Services
   * accounts, organizations, and Organizational Units that lost access to the AMI when it was
   * disabled do not regain access automatically. Once the AMI is available, it can be shared with
   * them again. Only the AMI owner can re-enable a disabled AMI. For more information, see Disable
   * an Amazon EC2 AMI in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableImage(
    request: ImageApi.EnableImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableImageRequestSchema }],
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
   * Export Image
   *
   * @remarks
   * Exports an Amazon Machine Image (AMI) to a VM file. For more information, see Exporting a VM
   * directly from an Amazon Machine Image (AMI) in the VM Import/Export User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportImage(
    request: ImageApi.ExportImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExportImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionExportImageRequestSchema }],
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
   * Import Image
   *
   * @remarks
   * To import your virtual machines (VMs) with a console-based experience, you can use the Import
   * virtual machine images to Amazon Web Services template in the Migration Hub Orchestrator
   * console. For more information, see the Migration Hub Orchestrator User Guide . Import single or
   * multi-volume disk images or EBS snapshots into an Amazon Machine Image (AMI). Amazon Web
   * Services VM Import/Export strongly recommends specifying a value for either the --license-type
   * or --usage-operation parameter when you create a new VM Import task. This ensures your
   * operating system is licensed appropriately and your billing is optimized. For more information,
   * see Importing a VM as an image using VM Import/Export in the VM Import/Export User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importImage(
    request: ImageApi.ImportImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ImportImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionImportImageRequestSchema }],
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
   * List Images In Recycle Bin
   *
   * @remarks
   * Lists one or more AMIs that are currently in the Recycle Bin. For more information, see Recycle
   * Bin in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listImagesInRecycleBin(
    request: ImageApi.ListImagesInRecycleBinRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListImagesInRecycleBin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListImagesInRecycleBinRequestSchema }],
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
   * Register Image
   *
   * @remarks
   * Registers an AMI. When you're creating an instance-store backed AMI, registering the AMI is the
   * final step in the creation process. For more information about creating AMIs, see Create an AMI
   * from a snapshot and Create an instance-store backed AMI in the Amazon EC2 User Guide. If
   * needed, you can deregister an AMI at any time. Any modifications you make to an AMI backed by
   * an instance store volume invalidates its registration. If you make changes to an image,
   * deregister the previous image and register the new image. Register a snapshot of a root device
   * volume You can use RegisterImage to create an Amazon EBS-backed Linux AMI from a snapshot of a
   * root device volume. You specify the snapshot using a block device mapping. You can't set the
   * encryption state of the volume using the block device mapping. If the snapshot is encrypted, or
   * encryption by default is enabled, the root volume of an instance launched from the AMI is
   * encrypted. For more information, see Create an AMI from a snapshot and Use encryption with
   * EBS-backed AMIs in the Amazon EC2 User Guide. Amazon Web Services Marketplace product codes If
   * any snapshots have Amazon Web Services Marketplace product codes, they are copied
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerImage(
    request: ImageApi.RegisterImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RegisterImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRegisterImageRequestSchema }],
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
   * Restore Image From Recycle Bin
   *
   * @remarks
   * Restores an AMI from the Recycle Bin. For more information, see Recover deleted Amazon EBS
   * snapshots and EBS-back AMIs with Recycle Bin in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreImageFromRecycleBin(
    request: ImageApi.RestoreImageFromRecycleBinRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreImageFromRecycleBin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRestoreImageFromRecycleBinRequestSchema },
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

export namespace ImageApi {
  export type CreateImage2Request = {
    body2: ActionCreateImageRequest;
  };

  export type DeregisterImage2Request = {
    body2: ActionDeregisterImageRequest;
  };

  export type DescribeImages2Request = {
    body2: ActionDescribeImagesRequest;
  };

  export type DisableImageRequestParams = {
    body2: ActionDisableImageRequest;
  };

  export type EnableImageRequestParams = {
    body2: ActionEnableImageRequest;
  };

  export type ExportImageRequestParams = {
    body2: ActionExportImageRequest;
  };

  export type ImportImageRequestParams = {
    body2: ActionImportImageRequest;
  };

  export type ListImagesInRecycleBinRequestParams = {
    body2: ActionListImagesInRecycleBinRequest;
  };

  export type RegisterImageRequestParams = {
    body2: ActionRegisterImageRequest;
  };

  export type RestoreImageFromRecycleBinRequestParams = {
    body2: ActionRestoreImageFromRecycleBinRequest;
  };
}
