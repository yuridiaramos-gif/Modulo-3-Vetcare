const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Catálogo de servicios y cuidados VetCare
const services = [
  { id: 1, name: 'Consulta General', category: 'Medicina Preventiva' },
  { id: 2, name: 'Vacunación Anual', category: 'Vacunas' },
  { id: 3, name: 'Baño y Estética Canina', category: 'Estética' },
  { id: 4, name: 'Desparasitación Interna', category: 'Tratamientos' }
];

// Endpoint GET con filtrado por querystring: /services?q=vacuna
app.get('/services', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase();

  if (!q) {
    return res.json(services);
  }

  const filtered = services.filter(
    (service) =>
      service.name.toLowerCase().includes(q) ||
      service.category.toLowerCase().includes(q)
  );

  res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`API VetCare corriendo en http://localhost:${PORT}`);
});
