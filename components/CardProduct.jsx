import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import { useCart } from '../context/CartContext'

export default function CardProduct({ item }) {
    const router = useRouter()
    const { addToCart } = useCart()

    const handleAddToCart = () => {
        addToCart(item)
        router.push('/')
    }

    return (
        <Pressable>
            <View key={item.id} style={styles.card}>
                <Image source={item.images} style={styles.productImage} />
                <Text style={styles.productPrice}>${item.price}</Text>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
                <Pressable style={styles.addButton} onPress={handleAddToCart}>
                    <Text style={styles.addButtonText}>Agregar al carrito</Text>
                </Pressable>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    card: {
        width: '100%',
        padding: 20,
        marginVertical: 10,
        backgroundColor: '#ffff',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    productImage: {
        width: '75%',
        height: 200,
        marginBottom: 10,
    },
    productPrice: {
        fontSize: 16,
        color: '#888',
    },
    description: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 15,
    },
    addButton: {
        backgroundColor: '#007bff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
})