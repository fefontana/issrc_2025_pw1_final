function TarjetaCuenta({ id, titular, tipo, saldo_base, cbu, alias, activa }) {

    "id": 4, 
    "titular": "Ana Martinez", 
    "tipo": "Cuenta Sueldo", 
    "saldo_base": 12000, 
    "cbu": "000044440000", 
    "alias": "ANA.SUELDO", 
    "activa": true 

  return (
    <div className="tarjeta-cuenta">
      
      <h2>{tipo}-Num:{id}-CBU:{cbu}-Alias:{alias}</h2>
      <p>Titular:{titular}</p>
      <p>Saldo: {saldo_base}</p>

    </div>
  );
}

export default TarjetaCuenta;
