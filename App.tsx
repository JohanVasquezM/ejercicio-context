import React from 'react'
import { SafeAreaView } from 'react-native'
import { ProviderEstudiante } from './context/contextestudiante'
import ListaEstudiante from './componentes/listaestudiante'

export default function App() {
  return (
    //ProviderEstudiante: proveedor que hace que la lista de estudiantes esté disponible globalmente
    <ProviderEstudiante> 
      {/*SafeAreaView(Componente nativo): asegura que la vista no se superponga con áreas no seguras del dispositivo(como barra de estado).*/}  
      <SafeAreaView> 
        {/*ListaEstudiante (Componente consumidor): accede a los estudiantes usando el contexto para mostrarlos*/}
        <ListaEstudiante />
      </SafeAreaView>
    </ProviderEstudiante>
  )
}
