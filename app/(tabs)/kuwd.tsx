import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View, } from "react-native";


export default function Rectangle() {

    const [gram, setGram] = useState(0)
    const [oz, setOz] = useState(0)

function rectangle () {

var result = gram  / 28.3495
setOz(result)

}


    return (
        <View style={styles.box}>
            <Text style={styles.textTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            {/*<Button title="ไปหน้า 2" />*/}

<Text>กรัม คือ {gram} g.</Text>
<Text>ออนซ์ คือ {oz} oz.</Text>




            <TextInput style={styles.TextInput}
                placeholder="กรัม"
                placeholderTextColor="gray"
                value={gram.toString()}
                onChangeText={(g) => setGram(Number(g))}>



            </TextInput>
            <TextInput style={styles.TextInput}
                placeholder="ออนซ์"
                placeholderTextColor="gray"
                value={oz.toString()}
                onChange={(oz) => setOz(Number(oz))}
            ></TextInput>

<Button title="คำนวณ" onPress={() => rectangle()}></Button>
        </View>


    )


}


const styles = StyleSheet.create({
    box: {
        flex: 1,
        backgroundColor: "lightsalmon",
        justifyContent: "center",
        alignItems: "center"
    },
    textTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "white"
    },

    TextInput: {
        borderWidth: 1,
        width: "80%",
        borderRadius: 20
    }




})