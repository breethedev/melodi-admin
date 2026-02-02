import { model } from "@medusajs/framework/utils"
import VendorAdmin from "./vendor-admin"
import VendorExternalIdentities from "./vendor-external-identities"

const Vendor = model.define("vendor", {
  id: model.id().primaryKey(),
  handle: model.text().unique(),
  name: model.text(),
  logo: model.text().nullable(),
  external_identities: model.hasMany(() => VendorExternalIdentities, {
    mappedBy: "vendor",
  }),
  admins: model.hasMany(() => VendorAdmin, {
    mappedBy: "vendor",
  }),
})

export default Vendor