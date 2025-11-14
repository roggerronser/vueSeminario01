import { fakerEN_US as faker } from "@faker-js/faker";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SERVICE_ROLE_KEY
);

const log = (tablaName, error) => {
  console.error(`Error en la tabla '${tablaName}': ${error.message}`);
  process.exit(1);
};

const mensaje = (msg) => console.log(msg);

const seedPasajeros = async (num) => {
  const pasajeros = [];

  for (let i = 0; i < num; i++) {
    pasajeros.push({
      nombre: faker.person.firstName(),
      apellidos: faker.person.lastName(),
      dni: faker.string.numeric(8),
      telefono: faker.phone
        .number("+519########")
        .replace(/\D/g, "")
        .slice(0, 20),
      correo: faker.internet.email(),
    });
  }

  const { data, error } = await supabase
    .from("pasajeros")
    .insert(pasajeros)
    .select("id");

  if (error) return log("pasajeros", error);
  mensaje("Pasajeros insertados correctamente");
  return data;
};

const seedPasajes = async (num) => {
  const pasajes = [];

  for (let i = 0; i < num; i++) {
    pasajes.push({
      origen: faker.location.city(),
      destino: faker.location.city(),
      fecha_viaje: faker.date.future({ years: 1 }).toISOString().split("T")[0],
      precio: faker.number.float({ min: 20, max: 300, precision: 0.01 }),
      empresa: faker.company.name(),
      aciento: faker.string.alphanumeric(3).toUpperCase(),
    });
  }

  const { data, error } = await supabase
    .from("pasajes")
    .insert(pasajes)
    .select("id");

  if (error) return log("pasajes", error);
  mensaje("Pasajes insertados correctamente");
  return data;
};

const seedReservas = async (pasajeros, pasajes, num) => {
  const reservas = [];

  for (let i = 0; i < num; i++) {
    reservas.push({
      pasajero_id: faker.helpers.arrayElement(pasajeros).id,
      pasaje_id: faker.helpers.arrayElement(pasajes).id,
      fecha_compra: faker.date.recent({ days: 30 }).toISOString(),
      metodo_pago: faker.helpers.arrayElement([
        "efectivo",
        "tarjeta",
        "transferencia",
      ]),
      estado: faker.helpers.arrayElement([
        "pendiente",
        "confirmada",
        "cancelada",
      ]),
    });
  }

  const { error } = await supabase.from("reserva").insert(reservas);
  if (error) return log("reserva", error);
  mensaje("Reservas insertadas correctamente");
};

const enviarDatos = async (num) => {
  const pasajeros = await seedPasajeros(num);
  const pasajes = await seedPasajes(num);
  await seedReservas(pasajeros, pasajes, num * 2);
  mensaje("Datos de ejemplo generados correctamente");
};

const num = 20;
enviarDatos(num);
