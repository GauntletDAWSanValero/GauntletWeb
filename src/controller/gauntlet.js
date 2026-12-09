import { findAllInDex, findMonInDex, registerPokemon, modifyPokemon, removePokemon } from '../service/gauntlet.js';

// Operación que devuelve todos los pokemons de la base de datos
const getPokedex = (async (req, res) => {
    const data = await findAllInDex();

    return res.status(200).json(data);
});

// Operación que devuelve un pokemon determinado
const getMonInDex = (async (req, res) => {
    const data = await findMonInDex(req.params.pokemon_name);
    if (pokedex[pokemon_name] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar ese pokemon'
        })
    }

    return res.status(200).json(data);
});

// Operación que registra un nuevo pokemon en la base de datos
const postPokemon = (async (req, res) => {
    await registerPokemon(
        req.body.species_id,
        req.body.nickname,
        req.body.level,
        req.body.hp_iv,
        req.body.atk_iv,
        req.body.def_iv,
        req.body.spa_iv,
        req.body.spd_iv,
        req.body.spe_iv,
        req.body.nature_id,
        req.body.ability_id,
        req.body.met_location_id);
    
    return res.status(201).json({});
});

// Operación que modifica un pokemon en la base de datos
const putPokemon = (async (req, res) => {
    await modifyPokemon(
    );

    return res.status(204).json({});
});

const deletePokemon = (async (req, res) => {
    await removePokemon(req.body.nickname);
    if (pokemon[nickname] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el pokemon'
        });
    }

    return res.status(204).end();
});

export {
    getPokedex,
    getMonInDex,
    postPokemon,
    putPokemon,
    deletePokemon,
};
