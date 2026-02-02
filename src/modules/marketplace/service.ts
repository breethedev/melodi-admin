import { MedusaService } from "@medusajs/framework/utils"
import Vendor from "./models/vendor"
import VendorAdmin from "./models/vendor-admin"
import VendorExternalIdentity from "./models/vendor-external-identities"

class MarketplaceModuleService extends MedusaService({
  Vendor,
  VendorAdmin,
  VendorExternalIdentity
}) { }

export default MarketplaceModuleService