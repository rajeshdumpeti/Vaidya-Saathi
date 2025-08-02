import React from 'react';
import { Text, StyleSheet, SafeAreaView } from 'react-native';

export default function DoctorLoginScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Patient Login</Text>
            <Text style={styles.subtitle}>This screen will let Patients log in securely.</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#00796B',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        paddingHorizontal: 16,
    },
});
