import { db } from "../configuration/database.js";

async function insertItems (req, res) {
    await Promise.all([
        db('items').insert({
            name: 'oran_berry',
            description: 'A held item that restores 10 HP in battle.'
        }),
        db('items').insert({
           name: 'potion',
           description: 'Restores the HP of a Pokémon by 20 points.'
        }),
        db('items').insert({
            name: 'chilan_berry',
            description: 'A held item that weakens one Normal-type move.'
        }),
        db('items').insert({
            name: 'bright_powder',
            description: 'A held item that casts a glare to reduce accuracy.'
        }),
    ]);

    console.log("All items inserted")
}

insertItems()
    .catch(console.error)
    .finally(() => db.destroy());
