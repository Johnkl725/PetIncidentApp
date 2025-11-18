/**
 * Script para generar datos de prueba de animales perdidos y en adopción
 * Ejecutar: node test-data-generator.js
 */

const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

// Coordenadas de Lima, Perú (distintos distritos)
const locations = [
  { name: 'Parque Kennedy, Miraflores', lat: -12.0464, lng: -77.0428 },
  { name: 'Plaza San Martín, Lima Centro', lat: -12.0464, lng: -77.0297 },
  { name: 'Larcomar, Miraflores', lat: -12.1338, lng: -77.0296 },
  { name: 'Parque de la Reserva, Lima', lat: -12.0707, lng: -77.0381 },
  { name: 'Costa Verde, Barranco', lat: -12.1479, lng: -77.0203 },
  { name: 'Ovalo Gutierrez, Miraflores', lat: -12.1050, lng: -77.0308 },
  { name: 'Parque Castilla, Lince', lat: -12.0814, lng: -77.0342 },
  { name: 'Campo de Marte, Jesús María', lat: -12.0752, lng: -77.0426 }
];

// Datos de animales perdidos
const lostPets = [
  {
    petName: 'Rocky',
    petType: 'dog',
    breed: 'Chihuahua',
    description: 'Mi compañero ha desaparecido. Es muy pequeño y asustadizo. Usa collar rojo. Por favor ayúdenme a encontrarlo.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/dogs/chihuahua.jpg']
  },
  {
    petName: 'Mauricio',
    petType: 'cat',
    breed: 'Criollo',
    description: 'Mi compañero ha desaparecido. El otro día cuando salimos a pasear, se asustó y salió corriendo. Si alguien lo ha visto por favor contacte conmigo por favor.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/cats/tabby.jpg']
  },
  {
    petName: 'Raúl',
    petType: 'cat',
    breed: 'Siamés',
    description: 'Mi compañero ha desaparecido. El otro día cuando salimos a pasear, se asustó y salió corriendo. Si alguien lo ha visto por favor contacte conmigo.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/cats/siamese.jpg']
  },
  {
    petName: 'Luna',
    petType: 'dog',
    breed: 'Labrador',
    description: 'Perra perdida desde ayer en la tarde. Es muy amigable y responde a su nombre. Tiene chip.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/dogs/labrador.jpg']
  },
  {
    petName: 'Simba',
    petType: 'cat',
    breed: 'Naranja',
    description: 'Gato naranja perdido, muy cariñoso. Última vez visto cerca del mercado.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/cats/orange.jpg']
  },
  {
    petName: 'Max',
    petType: 'dog',
    breed: 'Golden Retriever',
    description: 'Perro grande dorado, muy amigable. Se escapó durante paseo en el parque.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/dogs/golden.jpg']
  }
];

// Datos de animales en adopción
const adoptionPets = [
  {
    petName: 'Toby',
    petType: 'dog',
    breed: 'Mestizo',
    description: 'Perrito adorable busca hogar. Es juguetón, vacunado y desparasitado. Perfecto para familias.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/dogs/mixed.jpg']
  },
  {
    petName: 'Michi',
    petType: 'cat',
    breed: 'Criollo',
    description: 'Gatita rescatada busca familia amorosa. Es tranquila y le encanta dormir.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/cats/rescue.jpg']
  },
  {
    petName: 'Bobby',
    petType: 'dog',
    breed: 'Beagle',
    description: 'Cachorro en adopción responsable. Muy activo y cariñoso. Necesita espacio para jugar.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/dogs/beagle.jpg']
  },
  {
    petName: 'Pelusa',
    petType: 'cat',
    breed: 'Persa',
    description: 'Gatita blanca de 2 años busca hogar. Es muy tranquila y educada.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/cats/persian.jpg']
  },
  {
    petName: 'Thor',
    petType: 'dog',
    breed: 'Pastor Alemán',
    description: 'Perro adulto entrenado busca nuevo hogar. Excelente guardián y compañero.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/dogs/shepherd.jpg']
  },
  {
    petName: 'Nina',
    petType: 'cat',
    breed: 'Carey',
    description: 'Gatita rescatada de 6 meses. Juguetona y curiosa, busca familia responsable.',
    imageUrls: ['https://res.cloudinary.com/demo/image/upload/cats/calico.jpg']
  }
];

async function generateTestData() {
  console.log('🚀 Iniciando generación de datos de prueba...\n');

  try {
    // 1. Registrar usuario
    console.log('📝 Registrando usuario de prueba...');
    const registerRes = await axios.post(`${API_BASE}/auth/register`, {
      email: 'testuser@ejemplo.com',
      password: '123456',
      fullName: 'Usuario de Prueba',
      phone: '+51987654321'
    });

    const token = registerRes.data.data.token;
    console.log('✅ Usuario registrado\n');

    // 2. Crear animales perdidos
    console.log('🐕 Creando animales perdidos...');
    for (let i = 0; i < lostPets.length; i++) {
      const pet = lostPets[i];
      const location = locations[i % locations.length];

      await axios.post(
        `${API_BASE}/incidents`,
        {
          incidentType: 'lost',
          ...pet,
          latitude: location.lat,
          longitude: location.lng,
          locationName: location.name,
          contactPhone: '+51987654321',
          contactEmail: 'testuser@ejemplo.com'
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      console.log(`  ✅ ${pet.petName} (${pet.breed}) - ${location.name}`);
    }

    console.log('');

    // 3. Crear animales en adopción
    console.log('🏠 Creando animales en adopción...');
    for (let i = 0; i < adoptionPets.length; i++) {
      const pet = adoptionPets[i];
      const location = locations[(i + 3) % locations.length];

      await axios.post(
        `${API_BASE}/incidents`,
        {
          incidentType: 'adoption',
          ...pet,
          latitude: location.lat,
          longitude: location.lng,
          locationName: location.name,
          contactPhone: '+51987654321',
          contactEmail: 'testuser@ejemplo.com'
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      console.log(`  ✅ ${pet.petName} (${pet.breed}) - ${location.name}`);
    }

    console.log('\n🎉 ¡Datos de prueba generados exitosamente!');
    console.log('\n📊 Resumen:');
    console.log(`  - ${lostPets.length} animales perdidos`);
    console.log(`  - ${adoptionPets.length} animales en adopción`);
    console.log(`  - Total: ${lostPets.length + adoptionPets.length} incidentes\n`);

    console.log('🧪 Ahora puedes probar las APIs en Postman:');
    console.log('  - GET /api/incidents/lost-pets');
    console.log('  - GET /api/incidents/lost-pets?petName=Rocky');
    console.log('  - GET /api/incidents/lost-pets/nearby?latitude=-12.0464&longitude=-77.0428&radius=10');
    console.log('  - GET /api/incidents/adoption-pets');
    console.log('  - GET /api/incidents/adoption-pets/nearby?latitude=-12.0464&longitude=-77.0428&radius=10\n');

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

// Ejecutar
generateTestData();
