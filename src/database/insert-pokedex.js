import { db } from "../configuration/database.js";

/* todo: hay que añadir todos los pokemon que aparecen en el juego hasta el momento,
    sin embargo, vamos a utilizar los suficientes para tener unos 5 pokemon de prueba (de momento).
 */

// la descripción es la presente en el código base Pokemon FireRed Gauntlet en la ruta src/data/abilities.h
async function insertPokedex (req, res) {
    await Promise.all([
        db('pokedex').insert({
            pokemon_name: 'pidgey',
            type_1_id: 1,
            type_2_id: 10,
            base_hp: 40,
            base_atk: 45,
            base_def: 40,
            base_spa: 35,
            base_spd: 35,
            base_spe: 56,
            obtainable: true
        }),
        db('pokedex').insert({
            pokemon_name: 'pidgeotto',
            type_1_id: 1,
            type_2_id: 10,
            base_hp: 63,
            base_atk: 60,
            base_def: 55,
            base_spa: 50,
            base_spd: 50,
            base_spe: 71,
            obtainable: true
        }),
        db('pokedex').insert({
            pokemon_name: 'poltchageist',
            type_1_id: 4,
            type_2_id: 14,
            base_hp: 40,
            base_atk: 45,
            base_def: 45,
            base_spa: 74,
            base_spd: 54,
            base_spe: 50,
            obtainable: false
        }),
        db('pokedex').insert({
            pokemon_name: 'pancham',
            type_1_id: 7,
            type_2_id: 16,
            base_hp: 67,
            base_atk: 82,
            base_def: 62,
            base_spa: 46,
            base_spd: 48,
            base_spe: 43,
            obtainable: true
        }),
        db('pokedex').insert({
            pokemon_name: 'yamask-galar',
            type_1_id: 9,
            type_2_id: 14,
            base_hp: 38,
            base_atk: 55,
            base_def: 85,
            base_spa: 30,
            base_spd: 65,
            base_spe: 30,
            obtainable: false
        }),
        db('pokedex').insert({
            pokemon_name: 'rookidee',
            type_1_id: 10,
            type_2_id: null,
            base_hp: 38,
            base_atk: 47,
            base_def: 35,
            base_spa: 33,
            base_spd: 35,
            base_spe: 57,
            obtainable: true
        }),
        db('pokedex').insert({
            pokemon_name: 'corvisquire',
            type_1_id: 10,
            type_2_id: null,
            base_hp: 68,
            base_atk: 67,
            base_def: 55,
            base_spa: 43,
            base_spd: 55,
            base_spe: 77,
            obtainable: true
        }),
    ]);

    console.log("Pokedex inserted")
}

insertPokedex()
    .catch(console.error)
    .finally(() => db.destroy());
