import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";


export default function App(){

const router = useRouter()

return(
<View style={styles.box}>
    <Text style={styles.textTitle}>HOME</Text>
    <Button title="คำนวนพื้นที่สี่เหลียม" onPress={()=> router.navigate('/rectangle')} />

        <Button title="คำนวณกรัมเป็นออนซ์" onPress={()=> router.navigate('/kuwd')} />
    </View>

  )


}


const styles = StyleSheet.create({
    box:{
        flex: 1,
        backgroundColor: "black",
        justifyContent: "center",
        alignItems:"center"
    },
    textTitle:{
fontSize:22,
fontWeight:"700",
color:"white"
    }
})