import { 
  createWorkflow,
  WorkflowResponse,
  transform,
} from "@medusajs/framework/workflows-sdk"
import { 
  setAuthAppMetadataStep,
  useQueryGraphStep,
} from "@medusajs/medusa/core-flows"
import createVendorAdminStep from "./steps/create-vendor-admin"
import createVendorStep from "./steps/create-vendor"
import createVendorExternalIdentityStep from "./steps/create-vendor-external-identity"

export type CreateVendorWorkflowInput = {
  name: string
  handle?: string
  logo?: string
  admin: {
    email: string
    first_name?: string
    last_name?: string
  }
  external_identities: {
    provider: string
    external_id: string
    metadata?: Record<string, unknown>
  }[]
  authIdentityId: string
  createdByAdmin?: boolean
}

const createVendorWorkflow = createWorkflow(
  "create-vendor",
  function (input: CreateVendorWorkflowInput) {
    const vendor = createVendorStep({
      name: input.name,
      handle: input.handle,
      logo: input.logo,
    })

    const vendorAdminData = transform({
      input,
      vendor,
    }, (data) => {
      return {
        ...data.input.admin,
        vendor_id: data.vendor.id,
      }
    })

    const vendorExternalIdentityData = transform({
        input,
        vendor,
    }, (data) => {
        return data.input.external_identities.map(identity => ({
        ...identity,
        vendor_id: data.vendor.id
    }))
    })

    const vendorAdmin = createVendorAdminStep(
      vendorAdminData
    )

    createVendorExternalIdentityStep(
        vendorExternalIdentityData
    )

    setAuthAppMetadataStep({
      authIdentityId: input.authIdentityId,
      actorType: "vendor",
      value: vendorAdmin.id,
    })
    // @ts-ignore
    const { data: vendorWithAdminAndExternalIdentity } = useQueryGraphStep({
      entity: "vendor",
      fields: ["id", "name", "handle", "logo", "admins.*", "external_identities.*"],
      filters: {
        id: vendor.id,
      },
    })

    return new WorkflowResponse({
      vendor: vendorWithAdminAndExternalIdentity[0],
    })
  }
)

export default createVendorWorkflow