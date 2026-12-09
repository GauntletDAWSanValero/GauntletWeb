import express from 'express';
const gauntletRouter = express.Router();

import { getPokedex, getBox, getMonInBox, getMonInDex, postPokemon, putPokemon, deletePokemon } from '../controller/gauntlet.js';

gauntletRouter.get('/pokedex', getPokedex);
gauntletRouter.get('/pokedex/:pokemon_name', getMonInDex);
gauntletRouter.get('/pokemon', getBox);
gauntletRouter.get('/pokemon/:nickname', getMonInBox)
gauntletRouter.post('/pokemon', postPokemon);
gauntletRouter.put('/pokemon/:nickname', putPokemon);
gauntletRouter.delete('/pokemon/:nickname', deletePokemon);

export {
    gauntletRouter
};
