const data = require('./data.json');
const { db } = require('../utils/db.ts');
const  { MovieTable } = require('./schema/schema.ts');

async function seed() {
    try {
        for (const character of data) {
            const response = await db.insert(MovieTable).values(character);
            console.log('Inserted character:', response.rows[0]);
        }
    } catch (error) {
        console.log('Error seeding data:', error)
    }
}

seed()