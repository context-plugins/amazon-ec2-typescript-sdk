<!-- Generated file — do not edit; regenerated with the SDK. -->

# LaunchTemplates — operations

Accessor: `client.launchTemplates` · Source: `src/resources/launch-templates.ts` · 4 operations · Request types: namespace `LaunchTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLaunchTemplate

- **Signature**: `createLaunchTemplate(request: LaunchTemplates.CreateLaunchTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateLaunchTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LaunchTemplates.CreateLaunchTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLaunchTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLaunchTemplateRequest` | `actionCreateLaunchTemplateRequestSchema` | `src/models/action-create-launch-template-request.ts` |

### deleteLaunchTemplate

- **Signature**: `deleteLaunchTemplate(request: LaunchTemplates.DeleteLaunchTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteLaunchTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LaunchTemplates.DeleteLaunchTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLaunchTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLaunchTemplateRequest` | `actionDeleteLaunchTemplateRequestSchema` | `src/models/action-delete-launch-template-request.ts` |

### describeLaunchTemplates

- **Signature**: `describeLaunchTemplates(request: LaunchTemplates.DescribeLaunchTemplatesRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeLaunchTemplates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LaunchTemplates.DescribeLaunchTemplatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLaunchTemplatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLaunchTemplatesRequest` | `actionDescribeLaunchTemplatesRequestSchema` | `src/models/action-describe-launch-templates-request.ts` |

### modifyLaunchTemplate

- **Signature**: `modifyLaunchTemplate(request: LaunchTemplates.ModifyLaunchTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ModifyLaunchTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `LaunchTemplates.ModifyLaunchTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyLaunchTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyLaunchTemplateRequest` | `actionModifyLaunchTemplateRequestSchema` | `src/models/action-modify-launch-template-request.ts` |

