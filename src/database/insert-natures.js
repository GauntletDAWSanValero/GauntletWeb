import { db } from "../configuration/database.js";

async function insertNatures(req, res) {
    await Promise.all([
        db('natures').insert({
            name: 'lonely',
            boosted_stat: 'atk',
            boosted_percentage: 1.1,
            reduced_stat: 'def',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'brave',
            boosted_stat: 'atk',
            boosted_percentage: 1.1,
            reduced_stat: 'spe',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'adamant',
            boosted_stat: 'atk',
            boosted_percentage: 1.1,
            reduced_stat: 'spa',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'naughty',
            boosted_stat: 'atk',
            boosted_percentage: 1.1,
            reduced_stat: 'spd',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'bold',
            boosted_stat: 'def',
            boosted_percentage: 1.1,
            reduced_stat: 'atk',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'relaxed',
            boosted_stat: 'def',
            boosted_percentage: 1.1,
            reduced_stat: 'spe',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'impish',
            boosted_stat: 'def',
            boosted_percentage: 1.1,
            reduced_stat: 'spa',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'lax',
            boosted_stat: 'def',
            boosted_percentage: 1.1,
            reduced_stat: 'spd',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'timid',
            boosted_stat: 'spe',
            boosted_percentage: 1.1,
            reduced_stat: 'atk',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'hasty',
            boosted_stat: 'spe',
            boosted_percentage: 1.1,
            reduced_stat: 'def',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'jolly',
            boosted_stat: 'spe',
            boosted_percentage: 1.1,
            reduced_stat: 'spa',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'naive',
            boosted_stat: 'spe',
            boosted_percentage: 1.1,
            reduced_stat: 'spd',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'modest',
            boosted_stat: 'spa',
            boosted_percentage: 1.1,
            reduced_stat: 'atk',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'mild',
            boosted_stat: 'spa',
            boosted_percentage: 1.1,
            reduced_stat: 'def',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'quiet',
            boosted_stat: 'spa',
            boosted_percentage: 1.1,
            reduced_stat: 'spe',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'rash',
            boosted_stat: 'spa',
            boosted_percentage: 1.1,
            reduced_stat: 'spd',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'calm',
            boosted_stat: 'spd',
            boosted_percentage: 1.1,
            reduced_stat: 'atk',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'gentle',
            boosted_stat: 'spd',
            boosted_percentage: 1.1,
            reduced_stat: 'def',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'sassy',
            boosted_stat: 'spd',
            boosted_percentage: 1.1,
            reduced_stat: 'spe',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'careful',
            boosted_stat: 'spd',
            boosted_percentage: 1.1,
            reduced_stat: 'spa',
            reduced_percentage: 0.9
        }),
        db('natures').insert({
            name: 'hardy',
            boosted_stat: 'none',
            boosted_percentage: 1.0,
            reduced_stat: 'none',
            reduced_percentage: 1.0
        }),
        db('natures').insert({
            name: 'docile',
            boosted_stat: 'none',
            boosted_percentage: 1.0,
            reduced_stat: 'none',
            reduced_percentage: 1.0
        }),
        db('natures').insert({
            name: 'bashful',
            boosted_stat: 'none',
            boosted_percentage: 1.0,
            reduced_stat: 'none',
            reduced_percentage: 1.0
        }),
        db('natures').insert({
            name: 'quirky',
            boosted_stat: 'none',
            boosted_percentage: 1.0,
            reduced_stat: 'none',
            reduced_percentage: 1.0
        }),
        db('natures').insert({
            name: 'serious',
            boosted_stat: 'none',
            boosted_percentage: 1.0,
            reduced_stat: 'none',
            reduced_percentage: 1.0
        }),
    ]);

    console.log("All natures inserted")
}

insertNatures()
    .catch(console.error)
    .finally(() => db.destroy());
