import { db } from "../configuration/database.js";

async function insertNatures(req, res) {
    await Promise.all([
        db('natures').insert({
            name: 'lonely',
            boosted_stat: 'atk',
            reduced_stat: 'def'
        }),
        db('natures').insert({
            name: 'brave',
            boosted_stat: 'atk',
            reduced_stat: 'spe'
        }),
        db('natures').insert({
            name: 'adamant',
            boosted_stat: 'atk',
            reduced_stat: 'spa'
        }),
        db('natures').insert({
            name: 'naughty',
            boosted_stat: 'atk',
            reduced_stat: 'spd'
        }),
        db('natures').insert({
            name: 'bold',
            boosted_stat: 'def',
            reduced_stat: 'atk'
        }),
        db('natures').insert({
            name: 'relaxed',
            boosted_stat: 'def',
            reduced_stat: 'spe'
        }),
        db('natures').insert({
            name: 'impish',
            boosted_stat: 'def',
            reduced_stat: 'spa'
        }),
        db('natures').insert({
            name: 'lax',
            boosted_stat: 'def',
            reduced_stat: 'spd'
        }),
        db('natures').insert({
            name: 'timid',
            boosted_stat: 'spe',
            reduced_stat: 'atk'
        }),
        db('natures').insert({
            name: 'hasty',
            boosted_stat: 'spe',
            reduced_stat: 'def'
        }),
        db('natures').insert({
            name: 'jolly',
            boosted_stat: 'spe',
            reduced_stat: 'spa'
        }),
        db('natures').insert({
            name: 'naive',
            boosted_stat: 'spe',
            reduced_stat: 'spd'
        }),
        db('natures').insert({
            name: 'modest',
            boosted_stat: 'spa',
            reduced_stat: 'atk'
        }),
        db('natures').insert({
            name: 'mild',
            boosted_stat: 'spa',
            reduced_stat: 'def'
        }),
        db('natures').insert({
            name: 'quiet',
            boosted_stat: 'spa',
            reduced_stat: 'spe'
        }),
        db('natures').insert({
            name: 'rash',
            boosted_stat: 'spa',
            reduced_stat: 'spd'
        }),
        db('natures').insert({
            name: 'calm',
            boosted_stat: 'spd',
            reduced_stat: 'atk'
        }),
        db('natures').insert({
            name: 'gentle',
            boosted_stat: 'spd',
            reduced_stat: 'def'
        }),
        db('natures').insert({
            name: 'sassy',
            boosted_stat: 'spd',
            reduced_stat: 'spe'
        }),
        db('natures').insert({
            name: 'careful',
            boosted_stat: 'spd',
            reduced_stat: 'spa'
        }),
        db('natures').insert({
            name: 'hardy',
            boosted_stat: 'none',
            reduced_stat: 'none'
        }),
        db('natures').insert({
            name: 'docile',
            boosted_stat: 'none',
            reduced_stat: 'none'
        }),
        db('natures').insert({
            name: 'bashful',
            boosted_stat: 'none',
            reduced_stat: 'none'
        }),
        db('natures').insert({
            name: 'quirky',
            boosted_stat: 'none',
            reduced_stat: 'none'
        }),
        db('natures').insert({
            name: 'serious',
            boosted_stat: 'none',
            reduced_stat: 'none'
        }),
    ]);

    console.log("All natures inserted")
}

insertNatures()
    .catch(console.error)
    .finally(() => db.destroy());
