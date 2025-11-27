import React from "react";
import { View, Text, Button, TouchableOpacity } from "react-native";

const Login = ({ navigation }) => {
    const handleLogin = () => {
        navigation.navigate('Home');
    };
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>login</Text>

            <TouchableOpacity onPress={handleLogin}>
                <Text>Home</Text>
            </TouchableOpacity>
        </View>
    );
}

export default Login;
