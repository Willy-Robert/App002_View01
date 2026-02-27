import {Text, View } from 'react-native';

export default function App() {
  return (
   <View style={{ backgroundColor: 'blue', height:"100%", width:300 }}>
      <View style={{ backgroundColor: 'orange', height:"20%", width:"100%" }}>        
        <Text>Willy Robert Viana</Text>
        <Text>Curitiba</Text>
        <Text>27/02/26</Text>
      </View>

      <View style={{ backgroundColor: 'yellow', height:"70%", width:100 }}>        
        <Text>Willy Robert Viana</Text>
        <Text>Curitiba</Text>
        <Text>27/02/26</Text>
      </View>

      <View style={{ backgroundColor: 'red', height:"10%", width:200}}>
        <Text>Aula de dispositivos móveis</Text>
        <Text>Curso: Análise de desenvolvimento de sistemas</Text>
        <Text>Unicesumar</Text>
      </View>
    </View>
  );
}

