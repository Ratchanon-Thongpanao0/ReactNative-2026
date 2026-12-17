import { View } from 'react-native';
import Greeting from '../components/Greeting';
export default function TestGreeting(){
    return (
      <View style={{alignItems: 'center', top: 50}}>
        <Greeting name='Rexxar' lastname='the Chosen' />
        <Greeting name='Jaina' lastname='Proudmoore' />   
        <Greeting name='Valeera' lastname='Sanguine' />
      </View>
    );
}
