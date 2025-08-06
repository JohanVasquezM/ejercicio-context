import React, { createContext, useContext, useEffect, useState } from 'react'

type Estudiante = {
  id: string
  nombre: string
}

type estudiantecontext = {
  estudiantes: Estudiante[]
}

const ContextEstudiante = createContext<estudiantecontext>({estudiantes: []}) //(Context API)createContext: Permite crear un contexto para compartir datos entre componentes sin pasarlos manualmente como props

export const useEstudiantes = () => useContext(ContextEstudiante) //useContext: Hook que Permite acceder al estado global creado con createContext

export const ProviderEstudiante: React.FC<{ children: React.ReactNode }> = ({children}) => { //EstudiantesProvider: Envuelve a los componentes hijos para compartir el estado de estudiantes de forma global
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([ //useState: se usa para almacenar el arreglo de estudiantes de forma reactiva
    { id: '1', nombre: 'Juan' },
    { id: '2', nombre: 'Maria' },
    { id: '3', nombre: 'Carlos' },
  ])

  //Simula una carga de datos desde una fuente externa despues de 5 segundos
  useEffect(() => { //Hook que simula una llamada a una fuente externa (como una API) que actualiza la lista después de 5 segundos
    const tiempo = setTimeout(() => { //setTimeout: temporizador de JavaScript, Llama a la función setEstudiantes después de 5000 milisegundos (5 segundos)
      const masestudiantes: Estudiante[] = [
        {id: '4', nombre: 'Andrea'},
        {id: '5', nombre: 'Luis'},
        {id: '6', nombre: 'Miguel'},
        {id: '7', nombre: 'Rosa'},
        {id: '8', nombre: 'Nicole'},
        {id: '9', nombre: 'Daniel'},
        {id: '10', nombre: 'Jesica'},
      ]
      setEstudiantes(anterior => [...anterior, ...masestudiantes])
    }, 5000)

    return () => clearTimeout(tiempo)
  }, [])

//value={{estudiantes}}	 	(Valor del contexto): se pasa el estado actual como valor disponible para todos los componentes hijos
  return (
    <ContextEstudiante.Provider value={{estudiantes}}> 
      {children}
    </ContextEstudiante.Provider> 
  )
}
