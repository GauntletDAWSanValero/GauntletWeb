import { db } from "../configuration/database.js";

/* todo: hay que añadir todas las habilidades disponibles en el juego hasta el momento,
    sin embargo, vamos a utilizar las suficientes para tener 5 pokemon de prueba (de momento).
 */

// la descripción es la presente en el código base Pokemon FireRed Gauntlet en la ruta src/data/abilities.h
async function insertAbilities (req, res) {
    await Promise.all([
        db('abilities').insert({
            name: 'keen_eye',
            description: 'Accuracy can\'t be lowered.'
        }),
        db('abilities').insert({
            name: 'tangled_feet',
            description: 'Boosts evasion if confused.'
        }),
        db('abilities').insert({
            name: 'big_pecks',
            description: 'Defense can\'t be lowered.'
        }),
        db('abilities').insert({
            name: 'hospitality',
            description: 'Restores ally\'s HP on entry.'
        }),
        db('abilities').insert({
            name: 'heatproof',
            description: 'Halves Fire-type damage.'
        }),
        db('abilities').insert({
            name: 'iron_fist',
            description: 'Powers up punching moves.'
        }),
        db('abilities').insert({
            name: 'mold_breaker',
            description: 'Moves ignore Abilities.'
        }),
        db('abilities').insert({
            name: 'scrappy',
            description: 'Normal & Fighting hit Ghosts.'
        }),
        db('abilities').insert({
            name: 'wandering_spirit',
            description: 'Swaps Abilities on contact.'
        }),
        db('abilities').insert({
            name: 'unnerve',
            description: 'Foes can\'t eat Berries.'
        })
    ]);

    console.log("All abilities inserted")
}

insertAbilities()
    .catch(console.error)
    .finally(() => db.destroy());
