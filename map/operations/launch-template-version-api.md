<!-- Generated file — do not edit; regenerated with the SDK. -->

# LaunchTemplateVersionApi — operations

Accessor: `client.launchTemplateVersionApi` · Source: `src/resources/launch-template-version-api.ts` · 3 operations · Request types: namespace `LaunchTemplateVersionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLaunchTemplateVersion

- **Signature**: `createLaunchTemplateVersion(request: LaunchTemplateVersionApi.CreateLaunchTemplateVersionRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateLaunchTemplateVersion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LaunchTemplateVersionApi.CreateLaunchTemplateVersionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLaunchTemplateVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLaunchTemplateVersionRequest` | `actionCreateLaunchTemplateVersionRequestSchema` | `src/models/action-create-launch-template-version-request.ts` |

### deleteLaunchTemplateVersions

- **Signature**: `deleteLaunchTemplateVersions(request: LaunchTemplateVersionApi.DeleteLaunchTemplateVersionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteLaunchTemplateVersions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LaunchTemplateVersionApi.DeleteLaunchTemplateVersionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLaunchTemplateVersionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLaunchTemplateVersionsRequest` | `actionDeleteLaunchTemplateVersionsRequestSchema` | `src/models/action-delete-launch-template-versions-request.ts` |

### describeLaunchTemplateVersions

- **Signature**: `describeLaunchTemplateVersions(request: LaunchTemplateVersionApi.DescribeLaunchTemplateVersionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLaunchTemplateVersions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LaunchTemplateVersionApi.DescribeLaunchTemplateVersionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLaunchTemplateVersionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLaunchTemplateVersionsRequest` | `actionDescribeLaunchTemplateVersionsRequestSchema` | `src/models/action-describe-launch-template-versions-request.ts` |

