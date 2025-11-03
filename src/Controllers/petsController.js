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

export const criar = async (req, res) => {
    try {
    // De onde vem os dados, para uso e criação
        const {nome, especie, idade, dono, createdAt, updatedAt} =  req.body
        const dado = req.body

// Validação 
const camposObrigatorios = ['nome', 'especie', 'idade', 'dono'];

const faltando = camposObrigatorios.filter(campo => !dado[campo]);

if (faltando.length > 0) {
    return res.status(400).json({
        erro: `Os seguintes campos são obrigatórios: ${faltando.join(', ')}.`
    });
}

// Como eu crio o pet?
const novoPet = await PetsModel.create(dado);

res.status(201).json ({
    mensagem: 'Pet criado com sucesso',
    pet: novoPet
})

    } catch (error) {
        res.status(500).json ({
            erro: 'Erro ao criar pet',
            detalhes: error.message
        })
    }
}

export const apagar = async (req, res) => {
    try {
        const id = parseInt (req.params.id);

        const petExiste = await PetsModel.findById(id);
        if (!petExiste) {
            return res.status(404).json ({
                erro: 'Pet não encontrado com esse id',
                id: id
            })
        }
        await PetsModel.deletePet(id)

        res.status(200).json ({
            mensagem: 'Pet removido com sucesso',
           petRemovido: petExiste
        })

    } catch (error) {
        res.status(500).json ({
            erro: 'Erro ao apagar pet!',
            detalhes: error.message
        })
    }
} 

// PUT (ATUALIZAR)
export const atualizar = async (req, res ) => {
    try {
        const id = parseInt(req.params.id)
        const dados = req.body

        const petExiste = await PetsModel.findById(id);

        if (!petExiste) {
            return res.status(404).json ({
                erro: 'Pet não encontrado com esse id',
                id: id 
            })
        }

        if (dados.especie) {
            const especieValida = ['Cachorro', 'Gato', 'Coelho', 'Pássaro'];
            if (!especieValida.includes(dados.especie)) {
                return res.status(400).json ({
                    erro: 'Especie inválida!',
                    especieValida
                })
            }
        }

// Verificar a casa que está sendo editada 
const petAtualizado = await PetsModel.update (id, dados);
    res.status(200).json ({
    mensagem: 'Pet atualizado com sucesso',
    pet: petAtualizado
 })

    } catch (error) {
        res.status(500).json ({
            error: 'Erro ao atualizar pet',
            detalhes: error.message
        })
    }
}