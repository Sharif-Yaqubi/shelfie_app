import React, { Component } from 'react'
import { Text, View } from 'react-native'
import {Link} from 'expo-router'
import { useColorScheme } from 'react-native';
import { Colors } from '../constants/color';

export default class about extends Component {
  
  render() {
 const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;
    return (
      <View style={{ backgroundColor: theme.background, flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: theme.text }}> About Page </Text>

       <Link href="/" style={{ fontSize: 16, color: theme.link, marginVertical: 10, borderBottomWidth: 1 }}>
            <Text>Go to Home Page</Text>
        </Link>
      </View>
    )
  }
}

