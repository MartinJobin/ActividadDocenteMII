//      6.	Crear un arreglo con objetos "alumno" y sus propiedades son nombre, edad y calificaciones. Luego, escribir una función que calcule el promedio de las calificaciones. 
    // const alumnos = [
    //     {
    //         name: Viviana,
    //         edad: 19,
    //         calificacion: 10,
    //     },
    //     {
    //         name: Wendy,
    //         edad: 20,
    //         calificacion: 8,
    //     },
    //     {
    //         name: Gerson,
    //         edad: 18,
    //         calificacion: 9,
    //     }
    // ];
export const Ejercicio6 = () => {
    //Datos

    interface Estudiante {
      nombre: string;
      edad: number;
      calificacion: number
    }
  
    //objetos
    const estudiante1: Estudiante = {
      nombre: 'Viviana',
      edad: 19,
      calificacion: 10
    }
  
    const estudiante2: Estudiante = {
      nombre: 'Wendy',
      edad: 20,
      calificacion: 8
    }
  
    const estudiante3: Estudiante = {
      nombre: 'Gerson',
      edad: 18,
      calificacion: 9
    }
    const promedio=():number=>{
        let prom:number =(estudiante1.calificacion+estudiante2.calificacion+estudiante3.calificacion)/3;
      return prom
    }
    
  
    return (
      <div>
        <h4>6. Crear un arreglo con objetos "alumno" y sus propiedades son nombre, edad y calificaciones. Luego, escribir una función que calcule el promedio de las calificaciones.</h4>
        <span>{promedio()}</span>
      </div>
    )
  }