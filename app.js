const express = require('express');
const app = express();
const mysql = require('mysql2');
const Usuario = require('./models/models.js')
app.use(express.json());
//ROTAS
//inserindo dados 
app.post('/usuarios',async (req,res)=>{
   const {nome,idade,email}=req.body
  try{  const user = await Usuario.create({nome,idade,email})
    res.status(201).json(user)
  }catch(error){
    res.status(500).json({error:'Erro ao criar '})
  }
})

//Fazendo uma busca 
app.get('/usuarios', async (req, res) => {
  try{
   const resultado = await Usuario.findAll()
    for( const  user of  resultado){
      console.log(user.nome)
    }
    res.status(200).json({message:"Busca concluida "})
  }catch(err){
    res.status(500).json({error:'Erro ao buscar !'})
  }
});
//Alterando dados 
app.put('/usuarios/:id', async (req,res)=>{
    const id = req.params.id
    const {nome,email,idade}= req.body
  try{
        const usuario  = await Usuario.findByPk(id)
          await usuario.update({nome,email,idade})
          res.status(200).json({message:"Alterado com sucesso"})
  }catch(error){
          res.status(500).json({error:'Erro ao editar'})
        }
})
app.delete('/usuarios/:id',async(req,res)=>{
    const id=req.params.id
    try{
       const usuario  = await Usuario.findByPk(id)
         await usuario.destroy()
         res.status(200).json({message:"Apagado com sucesso"})
    }catch(error){
       res.status(500).json({message:"Error ao apagar"})
    }  
})
 
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
