import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View, } from "react-native";


export default function Rectangle() {

    const [area, setArea] = useState(0)
    const [width, setWidth] = useState(0)
    const [length, setLength] = useState(0)

function rectangle () {

var result = width * length
setArea(result)

}


    return (
        <View style={styles.box}>
            <Text style={styles.textTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            {/*<Button title="ไปหน้า 2" />*/}

<Text>ความกว้าง คือ {width} ซม.</Text>
<Text>ความยาว คือ {length} ซม.</Text>
<Text>พื้นที่สี่เหลี่ยม คือ {area} ตร.ซม</Text>



            <TextInput style={styles.TextInput}
                placeholder="กรอกความกว้าง"
                placeholderTextColor="gray"
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))}>



            </TextInput>
            <TextInput style={styles.TextInput}
                placeholder="กรอกความยาว"
                placeholderTextColor="gray"
                value={length.toString()}
                onChangeText={(l) => setLength(Number(l))}>

                </TextInput>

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