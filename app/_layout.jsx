import { Text, View } from 'react-native'
import { Tabs } from 'expo-router'
import { CartProvider, useCart } from '../context/CartContext'

function TabBarIcon({ icon, badge }) {
    return (
        <View>
            <Text>{icon}</Text>
            {badge > 0 && (
                <View
                    style={{
                        position: 'absolute',
                        top: -5,
                        right: -10,
                        backgroundColor: '#ff3b30',
                        borderRadius: 10,
                        minWidth: 20,
                        height: 20,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>
                        {badge}
                    </Text>
                </View>
            )}
        </View>
    )
}

function TabsLayout() {
    const { getItemCount } = useCart()
    const itemCount = getItemCount()

    return (
        <Tabs>
            <Tabs.Screen
                name="products"
                options={{
                    headerShown: false,
                    tabBarIcon: () => <TabBarIcon icon="📦" badge={0} />,
                }}
            />
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Cart',
                    tabBarIcon: () => <TabBarIcon icon="🛒" badge={itemCount} />,
                }}
            />
        </Tabs>
    )
}

export default function RootLayout() {
    return (
        <CartProvider>
            <TabsLayout />
        </CartProvider>
    )
}