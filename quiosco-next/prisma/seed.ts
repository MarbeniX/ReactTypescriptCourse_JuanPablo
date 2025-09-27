import { categories } from "./data/categories";
import { products } from "./data/products";
import { PrismaClient } from "../app/generated/prisma";

const prisma = new PrismaClient()

async function main(){
    try{
        await prisma.category.createMany({
            data: categories
        })
        await prisma.product.createMany({
            data: products
        })
    }catch (error) {
        console.error("Error during seeding:", error);
    }
}

main()
    .then( async () => {
        console.log("Seeding completed successfully.");
        await prisma.$disconnect();
    })
    .catch( async (error) => {
        console.error("Error during seeding:", error);
        await prisma.$disconnect();
    })