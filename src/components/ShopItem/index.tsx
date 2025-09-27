import { View, Text, TouchableOpacity } from 'react-native';
import { Trash2 } from 'lucide-react-native';

import { styles } from './styles';
import { StatusIcon } from '../StatusIcon';
import { FilterStatus } from '@/@types';

type ShopItemData = {
    status: FilterStatus;
    description: string;
}

type ShopItemProps = {
    data: ShopItemData;
    onStatusChange?: () => void;
    onRemove?: () => void;
}

export function ShopItem({ data, onStatusChange, onRemove }: ShopItemProps) {
    return (
        <View style={styles.container}>
            <TouchableOpacity activeOpacity={0.8} onPress={onStatusChange}>
                <StatusIcon status={data.status} />
            </TouchableOpacity>

            <Text style={styles.description}>
                {data.description}
            </Text>

            <TouchableOpacity activeOpacity={0.8} onPress={onRemove}>
                <Trash2 size={18} color="#828282" />
            </TouchableOpacity>
        </View>
    );
}