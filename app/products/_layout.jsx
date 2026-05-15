import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: 'Products' }} />
            <Stack.Screen name="[id]/index" options={{ title: 'Product detail' }} />
        </Stack>
    )
}