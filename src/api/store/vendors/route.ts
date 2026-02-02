// TODO: store/vendor GET route to display vendor products to customer
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

  const { data: vendors } = await query.graph({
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
  })

  res.json({
    vendors,
  })
}