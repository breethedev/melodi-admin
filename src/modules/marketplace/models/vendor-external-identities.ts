import { model } from "@medusajs/framework/utils"
import Vendor from "./vendor" // adjust import based on your file structure

const VendorExternalIdentity = model.define("vendor_external_identity", {
  id: model.id().primaryKey(),
  provider: model.text(),
  external_id: model.text(),
  vendor: model.belongsTo(() => Vendor, {
    mappedBy: "external_identities",
  }),
  metadata: model.json().nullable(),
})

export default VendorExternalIdentity
