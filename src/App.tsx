
//rafc+enter


import { Ejercicio1 } from "./typescript/Ejercicio1";
import { Ejercicio2 } from "./typescript/Ejercicio2";
import { Ejercicio3 } from "./typescript/Ejercicio3";
import { Ejercicio4 } from './typescript/Ejercicio4';
import { Ejercicio6 } from "./typescript/Ejercicio6";
import { Ejercicio7 } from "./typescript/Ejercicio7";
import { Ejercicio5 } from './typescript/Ejercicio5';


const App = () => {
  return (
    <div className="app-container">
      <h1 className="text-center">Actividad Docente</h1>
      <hr />
      <Ejercicio1/>
      <hr />
      <Ejercicio2/>
      <hr />
      <Ejercicio3/>
      <hr />
      <Ejercicio4/>
      <hr />
      <Ejercicio5/>
      <hr />
      <Ejercicio6/>
      <hr />
      <Ejercicio7/>
    </div>
  )
}

//default export
export default App;