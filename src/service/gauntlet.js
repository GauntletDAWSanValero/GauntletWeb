import { db } from '../configuration/database.js';

// Operación que devuelve todos los pokemon de la pokedex
const findAllInDex = (async () => {
    const result = await db('pokedex').select('*');
    return result;
});

// Operación que devuelve un pokemon determinado
const findMonInDex = (async (pokemon_name) => {
    const result = await db('pokedex').select('*').where({pokemon_name: pokemon_name}).first();
    return result;
});

// Operación que devuelve todos los pokemons en el PC
const findAllInBox = async () => {
    const result = await db('pokemon').select('*')
    return result;
}

// Operación que devuelve un pokemon determinado en el PC
const findMonInBox = async (nickname) => {
    const result = await db('pokemon')
        .select('*')
        .where({nickname: nickname})
        .first();
    return result;
}

// Operación que registra un nuevo pokemon en la base de datos
const registerPokemon = (async (
        species_id,
        nickname,
        level,
        hp_iv,
        atk_iv,
        def_iv,
        spa_iv,
        spd_iv,
        spe_iv,
        nature_id,
        ability_id,
        met_location_id) => {
    const result = await db('pokemon').insert({
        species_id: species_id,
        nickname: nickname,
        level: level,
        hp_iv: hp_iv,
        atk_iv: atk_iv,
        def_iv: def_iv,
        spa_iv: spa_iv,
        spd_iv: spd_iv,
        spe_iv: spe_iv,
        nature_id: nature_id,
        ability_id: ability_id,
        met_location_id: met_location_id
    });

    return result;
});

// Operación que modifica un pokemon en la base de datos
// FIXME: los datos se insertan fuera de orden
const modifyPokemon = (async (
        species_id,
        nickname,
        level,
        hp_iv,
        atk_iv,
        def_iv,
        spa_iv,
        spd_iv,
        spe_iv,
        nature_id,
        ability_id,
        item_id,
        met_location_id,
        move_1_id,
        move_2_id,
        move_3_id,
        move_4_id) => {
    const result = await db('pokemon').where({ nickname: nickname }).update({
        species_id: species_id,
        nickname: nickname,
        level: level,
        hp_iv: hp_iv,
        atk_iv: atk_iv,
        def_iv: def_iv,
        spa_iv: spa_iv,
        spd_iv: spd_iv,
        spe_iv: spe_iv,
        nature_id: nature_id,
        ability_id: ability_id,
        item_id: item_id,
        met_location_id: met_location_id,
        move_1_id: move_1_id,
        move_2_id: move_2_id,
        move_3_id: move_3_id,
        move_4_id: move_4_id
    });

    return result;
});

// Operación que elimina un pokemon de la base de datos
const removePokemon = (async (pokemonName) => {
    const result = await db('pokemon').del().where({ name: pokemonName });

    return result;
});

export {
    findAllInDex,
    findMonInDex,
    findAllInBox,
    findMonInBox,
    registerPokemon,
    modifyPokemon,
    removePokemon,
};