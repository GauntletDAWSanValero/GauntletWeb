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
    
    if (natures[nature_id] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la naturaleza'
        });
    }
    if (abilities[ability_id] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la habilidad'
        });
    }
    if (wild_locations[met_location_id] === undefined) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la ubicación'
        });
    }
    if (typeof nickname !== 'string' || nickname.length > 12 || nickname === "") {
        return res.status(400).json({
            error: 'Nickname debe ser un texto de 12 carácteres o menos'
        });
    }
    if (typeof level !== 'number' || level < 1 || level > 100) {
        return res.status(400).json({
            error: 'El nivel debe ser mayor de cero y menor o igual a 100.'
        });
    }
    if (typeof hp_iv !== 'number' || hp_iv < 0 || hp_iv > 31 ||
        typeof atk_iv !== 'number' || atk_iv < 0 || atk_iv > 31 ||
        typeof def_iv !== 'number' || def_iv < 0 || def_iv > 31 ||
        typeof spa_iv !== 'number' || spa_iv < 0 || spa_iv > 31 ||
        typeof spd_iv !== 'number' || spd_iv < 0 || spd_iv > 31 ||
        typeof spe_iv !== 'number' || spe_iv < 0 || spe_iv > 31 ) {
        return res.status(400).json({
            error: 'Las IVs tienen que ser numeros mayores o iguales a 0 y menores o iguales a 31'
        });
    }
    if (typeof nature_id !== 'number' || nature_id < 1 ||
        typeof ability_id !== 'number' || ability_id < 1 ||
        typeof met_location_id !== 'number' || met_location_id < 1) {
        return res.status(400).json({
            error: 'Las ids de naturaleza, habilidad y ubicación tienen que ser números mayores de 0'
        });
    }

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
