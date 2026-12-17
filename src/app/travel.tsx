
import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import Signup from '../components/week3/Signup';
import Card from '../components/week3/Card';
import Hotel from '../components/week3/Hotel';
import MyIcon from '../components/week3/MyIcon';
import Menu from '../components/week3/Menu';

export default function Travel() {
  return (
    <ScrollView>
      <View style={{ flex: 1, paddingTop: 50 }}>
        <Text>Text of Week 3</Text>
        <Menu />
        <Signup />
        <Card />
        <Hotel />
        <MyIcon title='หัวใจ' name='heart' size={30} color='orange'  />
        <MyIcon title='บ้าน' name='home' size={30} color='orange'  />

      </View>
    </ScrollView>
  );
}
