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


export const create = async (data) => {
    return await prisma.pets.create ({
        data: {
            nome: data.nome,
           especie: data.especie,
            idade: data.idade,
            dono: data.dono       
         }
        })
    }
    

    export const deletePet = async (id) => {
        return await prisma.pets.delete ({
            where: {id: Number(id)}
        })
    }
    
    export const update = async (id, data) => {
        return await prisma.pets.update({
            where: { id: Number(id) },
            data: {
                ...(data.nome && { nome: data.nome }),
                ...(data.especie && { especie: data.especie }),
                ...(data.idade && { idade: data.idade }),
                ...(data.dono && { dono: data.dono })
            }
        })
    }