//2.	Desarrolle una función que reciba un arreglo como parámetro y como resultado retorne la suma de los elementos del arreglo. 

export const Ejercicio2 = () => { 

    const calcularSuma = (array: number[]): number => {
        return array.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
    };

    const numeros: number[] = [2, 3, 5, 7, 11];
    const suma: number = calcularSuma(numeros);

    return (
        <div>
            <h3>2.Desarrolle una función que reciba un arreglo como parámetro y como resultado retorne la suma de los elementos del arreglo.</h3>
            <span> La suma es: {JSON.stringify(numeros, null, 2)} es: {suma}</span>
        </div>
    )
}