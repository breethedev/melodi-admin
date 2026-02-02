import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const { handle } = req.params
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

  const { data: [vendor] } = await query.graph({
    entity: "vendor",
    fields: [
      "id",
      "handle",
      "name", 
      "logo",
      "products.*",
      "products.variants.*",
      "products.variants.calculated_price.*"
    ],
    filters: {
      handle,
    },
  })

  if (!vendor) {
    return res.status(404).json({
      message: "Vendor not found"
    })
  }

  res.json({
    vendor,
  })
}