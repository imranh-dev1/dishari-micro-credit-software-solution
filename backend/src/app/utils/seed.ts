import { Role } from "../../generated/prisma/enums";
import config from "../config";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";

export const seedTesterSeo = async () => {
    try {
        const isTesterSeoExist = await prisma.user.findUnique({
            where: {
                email: config.ceo_email,
            }
        })

        if (isTesterSeoExist) {
            console.log("Tester Seo already exist............");
            return
        }

        const hashedPassword = await bcrypt.hash(config.ceo_password, Number(config.bcryptSaltRounds))

        const testerCEO = await prisma.user.create({
            data: {
                email: config.ceo_email,
                password: hashedPassword,
                role: Role.CEO, 
            }
        });
        console.log("CEO Created", testerCEO);

    } catch (error) {
        console.log("Error Seeding CEO: ", error)
        await prisma.user.delete({
            where: {
                email: config.ceo_email
            }
        })
    }
}