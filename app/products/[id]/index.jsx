import { View, Text } from 'react-native'
import React from 'react'
import { StyleSheet } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import products from '../../../data/products'
import { Image } from 'expo-image'
import { ScrollView } from 'react-native'

export default function ProductId() {
    const { id } = useLocalSearchParams();
    const product = products.find((p) => String(p.id) === String(id)) || {};
    return (
        <ScrollView>
            <View style={styles.container}>
                <View style={styles.card}>
                    <Image source={product.images} style={styles.productImage} />
                    <View style={styles.content}>
                        <Text style={styles.productPrice}>{product.price}</Text>
                        <Text style={styles.productTitle}>{product.title}</Text>
                        <Text style={styles.productDescription}>{product.description}</Text>
                    </View>
                </View>
                <View style={styles.comments}>
                    {product.reviews.map((review, index) => (
                        <View key={index} style={styles.commentCard}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 10 }}>{review.reviewerName}</Text>
                                <Text style={{ fontWeight: 'bold' }}>{review.rating}</Text>
                            </View>
                            <Text>{review.comment}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f3f3',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        padding: 20,
        width: '100%',
    },
    productImage: {
        width: '100%',
        height: 300,
        marginBottom: 10,
    },
    content: {
        width: '100%',
        padding: 20,
        gap: 10,
    },
    productTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    productDescription: {
        fontSize: 16,
        lineHeight: 24,
    },
    productPrice: {
        fontSize: 16,
        color: '#888',
    },
    comments: {
        backgroundColor: '#ffffff',
        borderEndEndRadius: 10,
        borderEndStartRadius: 10,
        padding: 20,
        width: '100%',
    },
    commentCard: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
    }
});