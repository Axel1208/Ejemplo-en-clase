function MatematicasMagicas() {
  const nombre = "Ospina + Morita";
  const edad = 17;
  const añoNacimiento = 2024 - edad;
  return (
    <div className="tarjeta">
      <h2>perfil de {nombre}</h2>
      <p>
        Si tienes edad {edad} años, naciste aproximadamente en :{añoNacimiento}
      </p>
      <p>¿Cuánto es 5 por 5? ¡Es {5 * 5}!</p>
    </div>
  );
}
export default MatematicasMagicas;