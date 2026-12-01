import express from 'express';
const gauntletRouter = express.Router();

import { getPokedex, getMonInDex, getBox, getMonInBox, postPokemon, putPokemon, deletePokemon } from '../controller/gauntlet.js';

gauntletRouter.get('/pokedex', getPokedex);
gauntletRouter.get('/pokedex/:pokemon_name', getMonInDex);
gauntletRouter.get('/pokemon', getBox);
gauntletRouter.get('/pokemon/:nickname', getMonInBox)
gauntletRouter.post('/pokemon', postPokemon);
gauntletRouter.put('/pokemons/:pokemon', putPokemon);
gauntletRouter.delete('/pokemons/:pokemon', deletePokemon);

export {
    gauntletRouter
};