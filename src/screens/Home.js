import React from "react";
import { View, Text, Button, TouchableOpacity} from "react-native";

const Home = ({ navigation }) => {
    const handleHome = () => {
        navigation.navigate('Login');
    };
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>   
            <Text>Home</Text>

            <TouchableOpacity onPress={handleHome}>
                <Text>Login</Text>
            </TouchableOpacity>
        </View>
    );
}

export default Home;
