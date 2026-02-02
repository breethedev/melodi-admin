import { CreateProductWorkflowInputDTO } from "@medusajs/framework/types"
import { 
  createWorkflow, 
  transform, 
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { 

  batchProductsWorkflow,
  BatchProductWorkflowInput,
  createRemoteLinkStep, 
  useQueryGraphStep,
} from "@medusajs/medusa/core-flows"
import { MARKETPLACE_MODULE } from "../../../modules/marketplace"
import { Modules } from "@medusajs/framework/utils"

type WorkflowInput = {
  vendor_admin_id: string
  products: BatchProductWorkflowInput
}

const batchVendorProductWorkflow = createWorkflow(
  "batch-vendor-product",
  (input: WorkflowInput) => {
    // Retrieve default sales channel to make the product available in.
    // Alternatively, you can link sales channels to vendors and allow vendors
    // to manage sales channels
    const { data: stores } = useQueryGraphStep({
      entity: "store",
      fields: ["default_sales_channel_id"],
    })

    const productData = transform({
      input,
      stores,
    }, (data) => {
        console.log("product data input", data.input.products)

      return {
        products: data.input.products.create?.map(product => ({ // Map over products array
          ...product,
          sales_channels: [
            {
              id: data.stores[0].default_sales_channel_id || "Default Sales Channel",
            },
          ],
        })),
      }
    })

            console.log("productData", productData)




    const createdProducts = batchProductsWorkflow.runAsStep({
      input: {
        create: productData.products
    }
    }).created

                console.log("createdProducts", createdProducts)

    
    const { data: vendorAdmins } = useQueryGraphStep({
  entity: "vendor_admin",
  fields: ["vendor.id"],
  filters: {
    id: input.vendor_admin_id,
  },
}).config({ name: "retrieve-vendor-admins" })

const linksToCreate = transform({
  input,
  createdProducts,
  vendorAdmins,
}, (data) => {
  return data.createdProducts.map((product) => {

    return {
      [MARKETPLACE_MODULE]: {
        vendor_id: data.vendorAdmins[0].vendor.id,
      },
      [Modules.PRODUCT]: {
        product_id: product.id,
      },
    }
  })
})

createRemoteLinkStep(linksToCreate)

const productIds = transform({
    createdProducts
}, (data) => {
    return data.createdProducts.map(p => p.id)
})



const { data: products } = useQueryGraphStep({
  entity: "product",
  fields: ["*", "variants.*"],
  filters: {
    id: productIds
  },
}).config({ name: "retrieve-products" })

return new WorkflowResponse({
  products: products,
})
  }
)

export default batchVendorProductWorkflow