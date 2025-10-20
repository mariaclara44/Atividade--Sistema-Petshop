//A consulta para o banco e dados fazeos no model
// ex: SELECT *FROM pets; poré estamos usando o PRISMA que abstrai o comando SQL

// Import o prisma Client
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

//Crio a variavel findAll e já exporto
export const findAll = async () => {
    return await prisma.pets.findMany({
        orderBy: { nome: 'asc'}
    })
} 

// Cria a variavel findById e já exporto
export const findById = async (id) => {
    return await prisma.pets.findUnique ({
        where: { id: Number(id) }
    })
} 
