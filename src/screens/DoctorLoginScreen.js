import React from 'react';
import { Text, StyleSheet, SafeAreaView } from 'react-native';
import { COLORS, FONT, SIZES } from '../constants/theme';

export default function DoctorLoginScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Doctor Login</Text>
            <Text style={styles.subtitle}>This screen will let doctors log in securely.</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        paddingHorizontal: SIZES.padding,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: SIZES.title,
        fontWeight: FONT.bold,
        color: COLORS.primary,
        marginBottom: SIZES.base / 2,
    },
    subtitle: {
        fontSize: SIZES.subtitle,
        color: COLORS.muted,
        textAlign: 'center',
        paddingHorizontal: SIZES.base,
    },
});
