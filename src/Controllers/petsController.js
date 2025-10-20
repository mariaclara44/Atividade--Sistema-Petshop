// Importar Model
import * as PetsModel from './../Models/petsModel.js'

export const listarTodos = async (req, res) => {
    try {
        const pets = await PetsModel.findAll();

        if (!pets || pets.length === 0)  {
            res.status(404).json ({
                total: pets.length,
                mensagem: 'Não há pets na lista',
                pets
            })
        }

        res.status(200).json ({
            total: pets.length,
            messagem: 'Listar pets',
            pets
        })

    }catch (error) {
        res.status(500).json ({
        erro: 'Erro interno de servidor',
        detalhes: error.message,
        status: 500
            })
    }
}

export const listaUm = async (req, res ) => {
    try{
        const id = req.params.id;
        const pets = await  PetsModel.findById(id);

        if (!pets) {
            res.status(200).json ({
            erro: 'Verifique se o id do pet existe',
            id: id
            })
        }
        res.status(200).json ({
            mensagem: 'Pet encontrado',
            pets
        })
    } catch (error) {
        res.status(500).json ({
            erro: 'Erro ao buscar o pet por id',
            detalhes: error.message
        })
    }

}