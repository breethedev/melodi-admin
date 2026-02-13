import {
  defineMiddlewares,
  MedusaRequest,
  MedusaResponse,
  MedusaNextFunction,
  ConfigModule,
} from "@medusajs/framework";
import cors from "cors";
import { parseCorsOrigins } from "@medusajs/framework/utils";
import { authenticate, validateAndTransformBody } from "@medusajs/framework/http";
import { PostVendorCreateSchema } from "./vendors/route";
import { AdminCreateProduct } from "@medusajs/medusa/api/admin/products/validators";

export default defineMiddlewares({
  routes: [
    {
      matcher: "/vendors*",
      middlewares: [
        (req: MedusaRequest, res: MedusaResponse, next: MedusaNextFunction) => {
          const configModule: ConfigModule = req.scope.resolve("configModule");

          return cors({
            origin: parseCorsOrigins(configModule.projectConfig.http.storeCors),
            credentials: true,
          })(req, res, next);
        },
      ],
    },
    {
      matcher: "/vendors",
      method: ["POST"],
      middlewares: [
        authenticate(["admin", "vendor"], ["session", "bearer"], {
          allowUnregistered: true,
        }),
        validateAndTransformBody(PostVendorCreateSchema),
      ],
    },

    {
      matcher: "/vendors/*",
      method: ["POST", "PUT", "DELETE"],
      middlewares: [authenticate("vendor", ["session", "bearer"])],
    },
    {
      matcher: "/vendors/products",
      method: ["POST"],
      middlewares: [validateAndTransformBody(AdminCreateProduct)],
    },
  ],
});
