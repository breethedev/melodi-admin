import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { z } from "@medusajs/framework/zod";
import createVendorWorkflow, {
  CreateVendorWorkflowInput,
} from "../../../workflows/marketplace/create-vendor";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";

export const PostVendorCreateSchema = z
  .object({
    name: z.string(),
    handle: z.string().optional(),
    logo: z.string().optional(),
    admin: z
      .object({
        email: z.string(),
        first_name: z.string().optional(),
        last_name: z.string().optional(),
      })
      .strict(),
    external_identities: z
      .array(
        z.object({
          provider: z.string(),
          external_id: z.string(),
          metadata: z.record(z.any(), z.any()).optional(),
        }),
      )
      .optional(),
  })
  .strict();

type RequestBody = z.infer<typeof PostVendorCreateSchema>;

export const GET = async (req: AuthenticatedMedusaRequest, res: MedusaResponse) => {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY);

  const { data: vendors } = await query.graph({
    entity: "vendors",
    fields: ["*", "product_link.product.*"],
  });

  res.json({
    vendors: vendors,
  });
};

export const POST = async (req: AuthenticatedMedusaRequest<RequestBody>, res: MedusaResponse) => {
  const vendorData = req.validatedBody;

  const { result } = await createVendorWorkflow(req.scope).run({
    input: {
      ...vendorData,
      authIdentityId: req.auth_context.auth_identity_id,
      createdByAdmin: true,
    } as CreateVendorWorkflowInput,
  });

  res.json({
    vendor: result.vendor,
  });
};
