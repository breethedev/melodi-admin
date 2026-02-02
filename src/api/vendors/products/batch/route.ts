import { 
  AuthenticatedMedusaRequest, 
  MedusaResponse,
} from "@medusajs/framework/http"
import { 
BatchWorkflowInput,
HttpTypes
} from "@medusajs/framework/types"
import batchVendorProductWorkflow from "../../../../workflows/marketplace/batch-vendor-product"

import { 
  ContainerRegistrationKeys,
} from "@medusajs/framework/utils"

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

  const { data: [vendorAdmin] } = await query.graph({
    entity: "vendor_admin",
    fields: ["vendor.products.*"],
    filters: {
      id: [
        // ID of the authenticated vendor admin
        req.auth_context.actor_id,
      ],
    },
  })

  res.json({
    products: vendorAdmin.vendor.products,
  })
}

export const POST = async (
  req: AuthenticatedMedusaRequest<HttpTypes.AdminBatchProductRequest>,
  res: MedusaResponse
) => {
    console.log(req.body)

  const { result } = await batchVendorProductWorkflow(req.scope)
    .run({
      input: {
        vendor_admin_id: req.auth_context.actor_id,
        products: req.body ?? [],
      },
    })

  res.json({
    products: result.products,
  })
}