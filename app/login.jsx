import { useRouter } from 'expo-router';
import { Button, Image, Text, View } from 'react-native';

export default function Login() {
    const router = useRouter();
    return (
        <View>
            <Image source={require('../../assets/Images/loginScreen.png')}
                className="w-full h-[400px] object-cover"
            />

            <View >
                <Text className="text-[30px] font-bold">Temvelo App</Text>
                <Text className= "text-[15px] text-grey">an app that bridges a gap between citizens and EEA</Text>
            </View>

            {/* <View>
                <Button title="Login" onPress={() => router.push("/")} />
            </View> */}

        </View>
    ); 
}

