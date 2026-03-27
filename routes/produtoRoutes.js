// routes/userRoutes.js 
const express = require('express'); 
const router = express.Router(); 
const produtoController = require('../controllers/produtoController'); 

// Lista todas as musicas
router.get('/', produtoController.getProduto); 

// Cria uma nova musica (espera nome, cantor, anoLancamento, linkMusica no body)
router.post('/', produtoController.createProduto); 

// Atualiza uma musica pelo ID (espera nome, cantor, anoLancamento, linkMusica no body)
router.put('/:id', produtoController.updateProduto); 

// Remove uma musica pelo ID
router.delete('/:id', produtoController.deleteProduto); 

module.exports = router;