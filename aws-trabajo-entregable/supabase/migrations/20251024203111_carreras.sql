
drop table if exists reserva cascade;
drop table if exists pasajes cascade;
drop table if exists pasajeros cascade;

drop type if exists estado_reserva;
drop type if exists metodo_pago;

create type estado_reserva as enum ('pendiente', 'confirmada', 'cancelada');
create type metodo_pago as enum ('efectivo', 'tarjeta', 'transferencia');

create table pasajeros (
  id bigint primary key generated always as identity not null,
  created_at timestamp default now() not null,
  nombre varchar(100) not null,
  apellidos varchar(100) not null,
  dni varchar(20) not null unique,
  telefono varchar(20),
  correo varchar(100)
);

create table pasajes (
  id bigint primary key generated always as identity not null,
  created_at timestamp default now() not null,
  origen varchar(100) not null,
  destino varchar(100) not null,
  fecha_viaje date not null,
  precio decimal(10,2) not null,
  empresa varchar(100) not null,
  aciento varchar(10) not null
);

create table reserva (
  id bigint primary key generated always as identity not null,
  pasajero_id bigint not null references pasajeros(id) on delete cascade,
  pasaje_id bigint not null references pasajes(id) on delete cascade,
  fecha_compra timestamp default now() not null,
  metodo_pago metodo_pago not null,
  estado estado_reserva default 'pendiente' not null
);
