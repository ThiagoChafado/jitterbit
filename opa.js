function sacar(valor, saldo) {
  if (valor > saldo) {
    throw new Error("Saldo insuficiente");
  }

  return saldo - valor;
}