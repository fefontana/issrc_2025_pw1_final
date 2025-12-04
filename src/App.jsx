import { useState } from 'react'
import './App.css'
//import peliculasData from "./peliculas-v2.js";
import cuentas from "./db/cuentas.json";
// Cuentas (Clientes)
// CUENTA id 3 NO DEBE MOSTRARSE porque esta enb false la prop activa

import movimientos from "./db/movimientos.json";

import TarjetaCuenta from "./TarjetaCuenta.jsx"

// Movimientos o transacciones
// Juan Perez: 5000 + 2000 - 500 = 6500 (Positivo, Normal)
// Maria Gonzalez: 1000 - 1500 - 200 = -700 (Rojo, Deudor)
// Ana Martinez: 12000 + 5000 - 1000 = 16000 (VIP Preferencial)
// La cuenta 3 no tiene movimientos aqui, pero igual no se muestra por estar inactiva.

import peliculasData from "./db/peliculas-v1.json";
import TarjetaPeli from "./TarjetaPeli.jsx"


function App() {
  const [count, setCount] = useState(0)

  function getMovimientos(idCuenta) {
    const movs = movimientos.filter(m => m.id_cuenta === idCuenta);
    return movs.reduce((acc, mov) => acc + mov.monto, 0);
  }

  function calcularSaldoFinal(cuenta) {
    const totalMovs = getMovimientos(cuenta.id);
    return cuenta.saldo_base + totalMovs;
  }

  return (
    <>
      <div>
        <p>Examen final programacion web 1 - ISSRC 2025</p>
        <p>Prof. Pablo Arona - Estud. Fernando Fontana</p>
      </div>

    <div className="contenedor-cuentas">

      <h1>Panel de Estado de Cuentas (Home Banking)</h1>
      <div className="grid-cuentas">
          {cuentas
            .filter(cuenta => cuenta.activa) // solo cuentas activas
            .map(cuenta => (
              <TarjetaCuenta
                key={cuenta.id}
                id={cuenta.id}
                titular={cuenta.titular}
                tipo={cuenta.tipo}
                saldo_base={cuenta.saldo_base}
                saldoFinal={calcularSaldoFinal(cuenta)}
                cbu={cuenta.cbu}
                alias={cuenta.alias}
                activa={cuenta.activa}
              />
            ))
          }
      </div>
    </div>

    <div className="contenedor-catalogo">
      <div className="grid-peliculas">
        {peliculasData
          .filter((peli) => peli.visible)   // Solo las visibles
          .map((peli) => (
            <TarjetaPeli
              key={peli.id}
              titulo={peli.titulo}
              genero={peli.genero}
              rating={peli.rating}
              imagen={peli.imagen}
              duracion={peli.duracion}
              argumento={peli.descripcion}
            />
          ))}



      </div>
    </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
