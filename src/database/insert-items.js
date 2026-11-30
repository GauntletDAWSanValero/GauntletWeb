import { db } from "../configuration/database.js";

async function insertItems (req, res) {
    await Promise.all([
        db('items').insert({
            name: 'oran_berry',
            description: 'Heals 10 HP once when HP falls under 50%, then it is consumed'
        }),
        db('items').insert({
           name: 'potion',
           description: 'Heals 20 HP, then it is consumed.'
        }),
        db('items').insert({
            name: 'chilan_berry',
            description: 'Halves damage taken from a Normal-type attack once, then it is consumed'
        }),
        db('items').insert({
            name: 'bright_powder',
            description: 'While equipped, precision of incoming moves is reduced to 90% of their original precision'
        }),
    ]);

    console.log("All items inserted")
}

insertItems()
    .catch(console.error)
    .finally(() => db.destroy());
