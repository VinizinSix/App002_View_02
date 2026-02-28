/*
Aula 02 - componente View
Autor - Vinicius Gabriel da Silva e Vinicius Silva de Andrade
Data - 27/02/2026
*/

// importar a biblioteca geral do React
import React from "react";
// importar os componentes NECESSÁRIOS
import { View, Text } from "react-native";

function App(){
  return(
  <View style={{alignItems: 'center', padding: '10px',backgroundColor: 'rgb(0, 255, 179)', height: "100%", width: "300px"}}>
    <View style={{marginBottom: "10px",borderTopRightRadius: "20px", borderTopStartRadius: "20px" , borderWidth:"5px", borderBlockColor:'#525252',backgroundColor: 'forestgreen', height: "20%", width: "80%"}}>
      <Text style={{fontSize: 20}} >COMPONENTE VIEW</Text>
   </View>
    <View style={{marginBottom: "10px", borderWidth:"5px", borderBlockColor:'#636363', backgroundColor: 'yellow', height: "60%", width: "80%"}}>
      <Text style={{fontSize: 30}} >CONTEÚDO</Text>
   </View>
   <View style={{borderWidth:"5px", borderBottomRightRadius: "20px", borderBottomLeftRadius: "20px", borderBlockColor:'#696969', backgroundColor: 'blue', height: "10%", width: "80%"}}>
      <Text>Vinicius Gabriel da Silva</Text>
      <Text>Vinicius Silva de Oliveira</Text>
      <Text>27/02/2026</Text>
      
   </View>
  </View>
  );
}
export default App;
