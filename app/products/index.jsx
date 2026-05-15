import { View, Text } from 'react-native'
import { StyleSheet } from 'react-native'
import products from '../../data/products'
import { FlatList } from 'react-native'
import CardProduct from '../../components/CardProduct'

export default function Products() {
    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <CardProduct item={item} />
                )}

            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#7a717150',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    }
});