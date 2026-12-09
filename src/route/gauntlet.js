import express from 'express';
const gauntletRouter = express.Router();

import { getPokedex, getMonInDex, postPokemon, putPokemon, deletePokemon } from '../controller/gauntlet.js';

gauntletRouter.get('/pokedex', getPokedex);
gauntletRouter.get('/pokedex/:pokemon_name', getMonInDex);
gauntletRouter.post('/pokemon', postPokemon);
gauntletRouter.put('/pokemon/:nickname', putPokemon);
gauntletRouter.delete('/pokemon/:nickname', deletePokemon);

export {
    gauntletRouter
};
