import { findAllInDex, findMonInDex, findAllInBox, findMonInBox, registerPokemon, modifyPokemon, removePokemon } from '../service/gauntlet.js';
import { db } from '../configuration/database.js';

// Operación que devuelve todos los pokemons de la base de datos
const getPokedex = (async (req, res) => {
    const data = await findAllInDex();

    return res.status(200).json(data);
});

// Operación que devuelve un pokemon determinado
const getMonInDex = (async (req, res) => {
    const data = await db('pokedex').where({ pokemon_name: req.params.pokemon_name }).first();
    if (data === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el pokemon'
        });
    }

    return res.status(200).json(data);
});

// Operacion que devuelve todos los pokemon de la caja
const getBox = (async (req, res)=>{
    const data = await findAllInBox();

    return res.status(200).json(data);
});

// Operacoin que devuelve un pokemon determinado de la caja
const getMonInBox = (async(req, res)=>{
    const data = await db('pokemon').where({ nickname: req.params.nickname }).first();
    if (data === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el pokemon'
        });
    }

    return res.status(200).json(data);
});

// Operación que registra un nuevo pokemon en la base de datos
const postPokemon = (async (req, res) => {
    const species = await db('pokedex').where({ species_id: req.body.species_id }).first();
    const nickname = await db('pokemon').where({ nickname: req.body.nickname }).first();
    const nature = await db('natures').where({ nature_id: req.body.nature_id }).first();
    const ability = await db('abilities').where({ ability_id: req.body.ability_id }).first();
    const met_location = await db('wild_encounter_location').where({ location_id: req.body.met_location_id }).first();
    if (species === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar esa especie de pokemon'
        });
    }
    if (nickname !== undefined) {
        return res.status(404).json({
            error: 'Ese pokemon ya existe'
        });
    }
    if (nature === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la naturaleza'
        });
    }
    if (ability === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la habilidad'
        });
    }
    if (met_location === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la ubicación'
        });
    }
    if (req.body.gender !== 'female' && req.body.gender !== 'male') {
        return res.status(400).json({
            error: 'El género debe ser "female" o "male"'
        });
    }
    if (typeof req.body.nickname !== 'string' || req.body.nickname.length > 12 || req.body.nickname === "") {
        return res.status(400).json({
            error: 'Nickname debe ser un texto de 12 carácteres o menos'
        });
    }
    if (typeof req.body.level !== 'number' || req.body.level < 1 || req.body.level > 100) {
        return res.status(400).json({
            error: 'El nivel debe ser mayor de cero y menor o igual a 100.'
        });
    }
    if (typeof req.body.hp_iv !== 'number' || req.body.hp_iv < 0 || req.body.hp_iv > 31 ||
        typeof req.body.atk_iv !== 'number' || req.body.atk_iv < 0 || req.body.atk_iv > 31 ||
        typeof req.body.def_iv !== 'number' || req.body.def_iv < 0 || req.body.def_iv > 31 ||
        typeof req.body.spa_iv !== 'number' || req.body.spa_iv < 0 || req.body.spa_iv > 31 ||
        typeof req.body.spd_iv !== 'number' || req.body.spd_iv < 0 || req.body.spd_iv > 31 ||
        typeof req.body.spe_iv !== 'number' || req.body.spe_iv < 0 || req.body.spe_iv > 31 ) {
        return res.status(400).json({
            error: 'Las IVs tienen que ser numeros mayores o iguales a 0 y menores o iguales a 31'
        });
    }
    if (typeof req.body.nature_id !== 'number' || req.body.nature_id < 1 ||
        typeof req.body.ability_id !== 'number' || req.body.ability_id < 1 ||
        typeof req.body.met_location_id !== 'number' || req.body.met_location_id < 1) {
        return res.status(400).json({
            error: 'Las ids de naturaleza, habilidad y ubicación tienen que ser números mayores de 0'
        });
    }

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
        req.body.caught,
        req.body.gender,
        req.body.nature_id,
        req.body.ability_id,
        req.body.met_location_id);

    return res.status(201).json({});
});

// Operación que modifica un pokemon en la base de datos
const putPokemon = (async (req, res) => {
    const species = await db('pokedex').where({ species_id: req.body.species_id }).first();
    const nickname = await db('pokemon').where({ nickname: req.params.nickname }).first();
    const nature = await db('natures').where({ nature_id: req.body.nature_id }).first();
    const ability = await db('abilities').where({ ability_id: req.body.ability_id }).first();
    const met_location = await db('wild_encounter_location').where({ location_id: req.body.met_location_id }).first();
    if (species === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la especie de pokemon'
        })
    }
    if (nickname === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el pokemon'
        });
    }
    if (nature === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la naturaleza'
        });
    }
    if (ability === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la habilidad'
        });
    }
    if (met_location === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la ubicación'
        });
    }
    if (req.body.gender !== 'female' && req.body.gender !== 'male') {
        return res.status(400).json({
            error: 'El género debe ser "female" o "male"'
        });
    }
    if (typeof req.body.nickname !== 'string' || req.body.nickname.length > 12 || req.body.nickname === "") {
        return res.status(400).json({
            error: 'Nickname debe ser un texto de 12 carácteres o menos'
        });
    }
    if (typeof req.body.level !== 'number' || req.body.level < 1 || req.body.level > 100) {
        return res.status(400).json({
            error: 'El nivel debe ser mayor de cero y menor o igual a 100.'
        });
    }
    if (typeof req.body.hp_iv !== 'number' || req.body.hp_iv < 0 || req.body.hp_iv > 31 ||
        typeof req.body.atk_iv !== 'number' || req.body.atk_iv < 0 || req.body.atk_iv > 31 ||
        typeof req.body.def_iv !== 'number' || req.body.def_iv < 0 || req.body.def_iv > 31 ||
        typeof req.body.spa_iv !== 'number' || req.body.spa_iv < 0 || req.body.spa_iv > 31 ||
        typeof req.body.spd_iv !== 'number' || req.body.spd_iv < 0 || req.body.spd_iv > 31 ||
        typeof req.body.spe_iv !== 'number' || req.body.spe_iv < 0 || req.body.spe_iv > 31 ) {
        return res.status(400).json({
            error: 'Las IVs tienen que ser numeros mayores o iguales a 0 y menores o iguales a 31'
        });
    }
    if (typeof req.body.nature_id !== 'number' || req.body.nature_id < 1 ||
        typeof req.body.ability_id !== 'number' || req.body.ability_id < 1 ||
        typeof req.body.met_location_id !== 'number' || req.body.met_location_id < 1) {
        return res.status(400).json({
            error: 'Las ids de naturaleza, habilidad y ubicación tienen que ser números mayores de 0'
        });
    }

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
        req.body.caught,
        req.body.gender,
        req.body.nature_id,
        req.body.ability_id,
        req.body.item_id,
        req.body.met_location_id
        );

    return res.status(204).json({});
});

// FIXME: no se detecta pokemon[nickname] y no sé porqué
const deletePokemon = (async (req, res) => {
    const nickname = await db('pokemon').where({ nickname: req.params.nickname }).first();
    if (nickname === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el pokemon'
        });
    }

    await removePokemon(req.params.nickname);

    return res.status(204).end();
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
