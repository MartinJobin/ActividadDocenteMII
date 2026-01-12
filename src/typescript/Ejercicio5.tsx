//Del siguiente arreglo identificar si el número es par o impar. Se solicita generar un nuevo arreglo que remplace el número por las palabras correspondiente:
//Si es número par, colocar par

//Si es número impar, colocar impar

export const Ejercicio5 = () => {

    const textoMayor: string = "sistemas";

    const suma: number = 7 + 5 + 2;
    const resta: number = 7 - 5 - 2;
    const multiplicacion: number = 7 * 5 * 2;
    const division: number = 7 / 5 / 2;
    const modulo: number = 7 % 5 % 2;

    return (
        <div>
            <h4>
                5. A partir del siguiente array determinar el texto mayor y
                realizar operaciones matemáticas.
            </h4>

            <p>Texto mayor: {textoMayor}</p>
            <p>Suma: {suma}</p>
            <p>Resta: {resta}</p>
            <p>Multiplicación: {multiplicacion}</p>
            <p>División: {division}</p>
            <p>Módulo: {modulo}</p>
        </div>
    );
};
