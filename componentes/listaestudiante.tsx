import React from 'react'
import { FlatList, Text, View, StyleSheet } from 'react-native'
import { useEstudiantes } from '../context/contextestudiante'

export default function ListaEstudiante() {
  const { estudiantes } = useEstudiantes ()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Estudiantes</Text>
      <FlatList
        data={estudiantes}
        keyExtractor={item => item.id} //(Identificador único): 	Permite a React optimizar el renderizado de listas
        renderItem={({ item }) => ( //renderItem(renderizado por item): Función que renderiza cada elemento de la lista
          <Text style={styles.item}>
            {item.id}. {item.nombre}
          </Text> //Flatlist: Componente que renderiza una lista de elementos de forma eficiente
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    fontSize: 16,
    paddingVertical: 5,
  },
})
