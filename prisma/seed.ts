import { PrismaClient } from '../src/generated/prisma/client.js';

const prisma = new PrismaClient();

async function seed() {
  const limit = 100;
  const offset = parseInt(process.argv[2] || '0', 10); // batch start index

  // Get a list of 100 Pokemon names and URLs
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  );
  const data = await res.json();
  const results = data.results;

  for (let i = 0; i < results.length; i++) {
    const pokemon = results[i];
    const pokeApiId = offset + i + 1;
    const name = pokemon.name;

    // set a random price and stock just to initialize
    const price = +(Math.random() * 100).toFixed(2);
    const stock = Math.floor(Math.random() * 20);

    await prisma.pokemon.upsert({
      where: {
        pokeApiId,
      },
      update: {},
      create: {
        name,
        pokeApiId,
        price,
        stock,
      },
    });

    console.log(`✔ Added ${name} (ID: ${pokeApiId}) to PokeMart`);
  }

  console.log(
    `✔ Seeded ${results.length} Pokemon from ${offset + 1} to ${offset + results.length}.`
  );
}

seed()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
