import { randomUUID } from "crypto";
import { PrismaClient, ToolUnitStatus } from "../generated/prisma/client.js";
import { AppError } from "../lib/errors.js";

export interface addToolResourceBodyType {
  name: string;
  description: string;
  quantity: number;
  status: ToolUnitStatus;
}

export async function addToolResource(
  prisma: PrismaClient,
  data: {
    improvisedName: string;
    description: string;
    quantity: number;
    status: ToolUnitStatus;
  },
) {
  try {
    //database transaction either run all or don't run anything
    return await prisma.$transaction(async (tx) => {
      let resource = await tx.toolResource.findUnique({
        where: { name: data.improvisedName },
      });

      //if resource doesn't exists
      if (!resource) {
        resource = await tx.toolResource.create({
          data: {
            name: data.improvisedName,
            description: data.description,
          },
        });
      }

      const units = Array.from({ length: data.quantity }, () => ({
        assetCode: `ASSET-${randomUUID()}`,
        toolResourceId: resource.id,
        status: data.status,
      }));
      console.log("THE UNITS ARE: ", units);

      await tx.toolUnit.createMany({
        data: units,
      });

      return {
        resource,
        quantityAdded: data.quantity,
      };
    });
  } catch (e) {
    throw new AppError("Couldn't add Unit", 500);
  }
}
