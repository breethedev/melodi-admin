import { 
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import MarketplaceModuleService from "../../../../modules/marketplace/service"
import { MARKETPLACE_MODULE } from "../../../../modules/marketplace"

type CreateVendorExternalIdentityStepInput = {
  provider: string
  external_id: string
  vendor_id: string
  metadata?: Record<string, unknown>
}[]

const createVendorExternalIdentityStep = createStep(
  "create-vendor-external-identity-step",
  async (
    externalIdData: CreateVendorExternalIdentityStepInput, 
    { container }
  ) => {
    const marketplaceModuleService: MarketplaceModuleService = 
      container.resolve(MARKETPLACE_MODULE)

    const vendorExternalIdentity = await marketplaceModuleService.createVendorExternalIdentities(
      externalIdData
    )

    return new StepResponse(
      vendorExternalIdentity,
      vendorExternalIdentity[0].id
    )
  },
  async (vendorExternalIdentityId, { container }) => {
    if (!vendorExternalIdentityId) {
      return
    }
    
    const marketplaceModuleService: MarketplaceModuleService = 
      container.resolve(MARKETPLACE_MODULE)

    marketplaceModuleService.deleteVendorAdmins(vendorExternalIdentityId)
  }
)

export default createVendorExternalIdentityStep