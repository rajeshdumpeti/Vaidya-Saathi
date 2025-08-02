import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function RoleButton({ title, onPress, filled = true }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.button, filled ? styles.filled : styles.outlined]}>
            <Text style={[styles.text, filled ? styles.filledText : styles.outlinedText]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: '80%',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginVertical: 8,
        borderWidth: 1.5,
    },
    filled: {
        backgroundColor: '#00796B',
        borderColor: '#00796B',
    },
    outlined: {
        backgroundColor: 'transparent',
        borderColor: '#ccc',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
    filledText: {
        color: 'white',
    },
    outlinedText: {
        color: '#333',
    },
});
