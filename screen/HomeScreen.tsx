import {StatusBar} from 'expo-status-bar';
import React from 'react'; 
import { View, Button, StyleSheet} from "react-native";
import { createStaticNavigation, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator} from "@react-navigation/native-stack";
import HomeScreen from './screens/HomeScreen'; 
import DetailsScreen from './screens/DetailsScreen';

export type RootStackParamList = {
    Home: undefined;
    Details: undefined;
};
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App(){  
    return(
       
        <view style = {styles. container}>
            <text style={styles.text}>this is my Home Screen</text>
            <button title = "Go to Details"
             onProgress={() => navigation.navigate('Details')}
             />
        </view>
    );
}
const styles = StyleSheet.create({
    constainer: {
        flex:1,
        alignItems:'center',
        justifyContent:'center',}

    text: {fontSize:20,
        marginBottom:20},
    }
);
