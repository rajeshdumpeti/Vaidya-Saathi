import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import RoleButton from '../components/RoleButton';

export default function WelcomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Image source={require('../assets/onboarding.png')} style={styles.image} resizeMode="contain" />
            <Text style={styles.title}>Vaidya Saathi</Text>
            <Text style={styles.subtitle}>Connecting Patients with Healthcare Professionals for Better Care</Text>

            <View style={styles.buttonGroup}>
                <RoleButton title="Continue as Doctor" onPress={() => navigation.navigate('DoctorLogin')} />
                <RoleButton title="Continue as Patient" onPress={() => navigation.navigate('PatientLogin')} filled={false} />
            </View>

            <Text style={styles.footer}>Your health companion for seamless medical consultations</Text>
            <Text style={styles.version}>Version 1.0.0</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
    image: { width: '90%', height: 200, marginBottom: 20 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#00796B', marginBottom: 6 },
    subtitle: { textAlign: 'center', color: '#555', marginBottom: 24 },
    buttonGroup: { marginVertical: 16, width: '100%', alignItems: 'center' },
    footer: { marginTop: 40, color: '#888', textAlign: 'center' },
    version: { fontSize: 12, color: '#aaa', marginTop: 4 },
});
