import { db } from "../configuration/database.js";

async function insertLocations(req, res) {
    await Promise.all([
        db('wild_encounter_location').insert({ name: 'route_1'}),
        db('wild_encounter_location').insert({ name: 'route_21_north'}),
        db('wild_encounter_location').insert({ name: 'route_22'}),
        db('wild_encounter_location').insert({ name: 'viridian_city'}),
        db('wild_encounter_location').insert({ name: 'route_2'}),
        db('wild_encounter_location').insert({ name: 'viridian_forest'}),
        db('wild_encounter_location').insert({ name: 'pewter_city'}),
    ]);

    console.log("Wild encounter locations data inserted")
}

insertLocations()
    .catch(console.error)
    .finally(() => db.destroy());
