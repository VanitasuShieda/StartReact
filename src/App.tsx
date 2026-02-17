import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Titulo from './Titulo'

function App() {
  const [count, setCount] = useState(0)
  const AppName = "Vite + React"

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

    <hr />

      <p>Hola mundo</p>
    <hr />
      El uso de variables en React es sencillo, solo hay que declararlas dentro del componente y luego usarlas dentro del JSX. Por ejemplo, si queremos mostrar el nombre de la aplicación, podemos declarar una variable llamada AppName y asignarle el valor "Vite + React". Luego, podemos usar esa variable dentro del JSX para mostrar su valor.
      <p>Bienvenidos a {AppName}</p>

      <hr />
      mi primera funcion en React es una funcion que devuelve un elemento JSX, en este caso un titulo. La funcion se llama Titulo y dentro de ella declaramos una variable llamada titulo y le asignamos el valor "Introduccion declaracion de variables en React". Luego, hacemos una condicion para verificar si el valor de la variable titulo es igual a "Hola mundo". Si es asi, devolvemos un elemento h1 con el valor de la variable titulo. Si no es asi, devolvemos un elemento h1 con el texto "El titulo no es Hola mundo". Finalmente, exportamos la funcion Titulo para poder usarla en otros archivos.
      <Titulo />

      <hr />
      <h4> Como funciona </h4>
      react lo que hace toma el codigo que escribimos en jsx o con tsx e intenta transformarlo a codigo html esto lo que hara es crear 
      un arbol de elementos html que se llama DOM virtual, este DOM virtual es una representacion del DOM real que se encuentra en el navegador, 
      cada vez que hacemos un cambio en el estado de un componente, react compara el DOM virtual con el DOM real y solo actualiza los elementos que han cambiado, esto hace que la aplicacion sea mas rapida y eficiente.
      <br />
      <br />
      y esto le da la responsabilidad a alguien mas de actualizar el DOM de manera eficiente, ya que solo actualiza los elementos que han cambiado, en lugar de actualizar todo el DOM cada vez que hay un cambio en el estado de un componente. Esto hace que la aplicacion sea mas rapida y eficiente, ya que no se esta actualizando todo el DOM cada vez que hay un cambio en el estado de un componente.
      
      
      
      
    </>
  )
}

export default App
