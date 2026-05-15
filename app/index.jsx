import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { useCart } from '../context/CartContext'

export default function Cart() {
    const { cartItems, updateQuantity, removeFromCart, getTotal } = useCart()
    const total = getTotal()

    if (cartItems.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.empty}>Your cart is empty</Text>
            </View>
        )
    }

    const renderItem = ({ item }) => (
        <View style={styles.itemCard}>
            <Image source={item.images} style={styles.itemImage} />
            <View style={styles.itemDetails}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemPrice}>${item.price}</Text>
                <Text style={styles.itemSubtotal}>
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </Text>
            </View>
            <View style={styles.quantityControls}>
                <Pressable
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Text style={styles.quantityButtonText}>-</Text>
                </Pressable>
                <Text style={styles.quantity}>{item.quantity}</Text>
                <Pressable
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Text style={styles.quantityButtonText}>+</Text>
                </Pressable>
            </View>
            <Pressable
                style={styles.removeButton}
                onPress={() => removeFromCart(item.id)}>
                <Text style={styles.removeButtonText}>X</Text>
            </Pressable>
        </View>
    )

    return (
        <View style={styles.container}>
            <FlatList
                data={cartItems}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
            />
            <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.total}>${total.toFixed(2)}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f3f3',
        padding: 20,
    },
    list: {
        paddingBottom: 20,
    },
    empty: {
        fontSize: 18,
        color: '#888',
        textAlign: 'center',
        marginTop: 40,
    },
    itemCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        alignItems: 'center',
    },
    itemImage: {
        width: 70,
        height: 70,
        borderRadius: 10,
    },
    itemDetails: {
        flex: 1,
        marginLeft: 15,
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    itemPrice: {
        fontSize: 14,
        color: '#888',
        marginTop: 5,
    },
    itemSubtotal: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 5,
    },
    quantityControls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityButton: {
        width: 30,
        height: 30,
        backgroundColor: '#007bff',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    quantity: {
        fontSize: 16,
        fontWeight: 'bold',
        marginHorizontal: 10,
    },
    removeButton: {
        width: 30,
        height: 30,
        backgroundColor: '#ff3b30',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },
    removeButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 15,
        marginBottom: 20,
    },
    totalLabel: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    total: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#007bff',
    },
})