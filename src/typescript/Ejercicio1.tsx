//1.	Crear una función con parámetros que permita calcular el área de un cuadrado.//

export const Ejercicio1 = () => {
    const calcularArea = (lado1: number): number =>{
        return Math.pow(lado1, 2 );
    }
  return (
    <div>
      <h3>1. Crear una función con parámetros que permita calcular el área de un cuadrado.</h3>
      <span>El área del cuadrado es: {calcularArea(9)} (cm²)</span>
    </div>
  )
}

export default Ejercicio1