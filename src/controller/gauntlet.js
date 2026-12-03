import { findAllInDex, findMonInDex, findAllInBox, findMonInBox, registerPokemon, modifyPokemon, removePokemon } from '../service/gauntlet.js';

// Operación que devuelve todos los pokemons de la base de datos
const getPokedex = (async (req, res) => {
    const data = await findAllInDex();

    return res.status(200).json(data);
});

// Operación que devuelve un pokemon determinado
const getMonInDex = (async (req, res) => {
    const data = await findMonInDex(req.params.pokemon_name);

    return res.status(200).json(data);
});

// Operación que enseña todos los pokemon de la base de datos
const getBox = (async (req, res) => {
    const data = await findAllInBox();

    return res.status(200).json(data);
});

// Operación que devuelve un pokemon capturado determinado
const getMonInBox = (async (req, res) => {
    const data = await findMonInBox(req.params.nickname);

    return res.status(200).json(data);
})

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
        req.body.item_id,
        req.body.met_location_id,
        req.body.move_1_id,
        req.body.move_2_id,
        req.body.move_3_id,
        req.body.move_4_id
    );

    return res.status(204).json({});
});

const deletePokemon = (async (req, res) => {
    await removePokemon(req.body.nickname)

    return res.status(204).json({})
});

export {
    getPokedex,
    getMonInDex,
    getBox,
    getMonInBox,
    postPokemon,
    putPokemon,
    deletePokemon,
};