import { Entypo, FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';




const Input = ({ setInput, inputvalue, label, ispassword, dropdownData, disabled, righticon, callonfocus }: any) => {
    const [thefocuedInputs, setthefocuedInputs] = useState(false);
    const [showpassword, setshowpassword] = useState(true);
    const getselectTheOption = (v: any) => {
        setInput(v)
        console.log(v);
        setthefocuedInputs(false)
    }
    return (
        <View style={{ position: 'relative' }}>
            <TextInput
                style={{ width: '100%', height: 64, borderWidth: 1, borderColor: '#e0e0e0', color: '#000', borderRadius: 100, padding: 8, paddingTop: (inputvalue || thefocuedInputs) ? 20 : 0, paddingHorizontal: 24, marginBottom: 16 }}
                placeholder={label ?? "Enter Value"}
                placeholderTextColor="#aaa"
                secureTextEntry={ispassword && showpassword}
                onFocus={() => {
                    setthefocuedInputs(true)
                    if (callonfocus) {
                        callonfocus()
                    }

                }}
                onBlur={() => setthefocuedInputs(false)}
                value={inputvalue}
                onChangeText={disabled ? () => { } : setInput}
            />
            {(inputvalue || thefocuedInputs) && <Text style={{ fontSize: 12, position: 'absolute', top: 7, left: 22, color: '#5f8276' }}>{label ?? "Enter Value"}</Text>}

            {ispassword && <TouchableOpacity onPress={() => setshowpassword((prev) => !prev)} style={{ position: 'absolute', right: 5, top: 16 }} >
                {showpassword ? <FontAwesome name="eye-slash" size={24} color="#c9c9c9" /> : <FontAwesome name="eye" size={24} color="black" />}
            </TouchableOpacity>}
            {dropdownData && <TouchableOpacity onPress={() => setshowpassword((prev) => !prev)} style={{ position: 'absolute', right: 20, top: 16 }} >
                {thefocuedInputs ? <Entypo name="chevron-up" size={20} color="#c9c9c9" /> : <Entypo name="chevron-down" size={20} color="#c9c9c9" />}
            </TouchableOpacity>}

            {righticon && <TouchableOpacity onPress={() => setshowpassword((prev) => !prev)} style={{ position: 'absolute', right: 20, top: 16 }} >
                {righticon}
            </TouchableOpacity>}

            {dropdownData && thefocuedInputs &&
                dropdownData?.length > 0 && <ScrollView nestedScrollEnabled={true} style={{ position: 'absolute', width: '100%', right: 0, height: 200, top: 70, backgroundColor: '#fff', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5, zIndex: 9999, }}>
                    {
                        dropdownData?.map((item: any, index: number) => (
                            <TouchableOpacity onPress={() => getselectTheOption(item)} key={index} style={{ paddingVertical: 16 }}>
                                <Text style={{ fontSize: 16, color: '#000' }}>{item}</Text>
                            </TouchableOpacity>
                        ))
                    }
                    <View style={{ height: 20 }}></View>
                </ScrollView >}
        </View>
    );
}


export default Input;
