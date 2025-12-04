function TarjetaCuenta({ id, titular, tipo, saldo_base, saldoFinal, cbu, alias, activa }) {

  return (
    <div className="tarjeta-cuenta">
      
      <h2>{tipo}-Num:{id}-CBU:{cbu}-Alias:{alias}</h2>
      <p>Titular:{titular}</p>
      <p>Saldo: {saldo_base}</p>
      <p>Saldo Final Calculado: $ {saldoFinal}</p>
      <p>StatusActiva: {activa ? "Sí" : "No"}</p>
      

    </div>
  );
}

export default TarjetaCuenta;
