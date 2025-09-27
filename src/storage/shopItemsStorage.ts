import AsyncStorage from "@react-native-async-storage/async-storage";
import { FilterStatus } from "@/@types";

const SHOP_ITEMS_STORAGE_KEY = "@shopping:items";

export type ItemStorage = {
    id: string;
    description: string;
    status: FilterStatus;
}

async function getAllItems(): Promise<ItemStorage[]> {
    try {
        const storage = await AsyncStorage.getItem(SHOP_ITEMS_STORAGE_KEY);
        const items: ItemStorage[] = storage ? JSON.parse(storage) : [];
        return items;
    } catch (error) {
        throw new Error("GET_ALL_ITEMS: " + error);
    }
}

async function getItemByStatus(status: FilterStatus): Promise<ItemStorage[]> {
    const items = await getAllItems();
    return items.filter(item => item.status === status);
}

async function saveItems(items: ItemStorage[]): Promise<void> {
    try {
        await AsyncStorage.setItem(SHOP_ITEMS_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
        throw new Error("SAVE_ITEMS: " + error);
    }
}

async function addItem(item: ItemStorage): Promise<ItemStorage[]> {
    const items = await getAllItems();
    const updatedItems = [...items, item];
    await saveItems(updatedItems);
    return updatedItems;
}

async function removeItem(id: string): Promise<void> {
    const items = await getAllItems();
    const updatedItems = items.filter(item => item.id !== id);
    await saveItems(updatedItems);
}

async function clearAll(): Promise<void> {
    try {
        await AsyncStorage.removeItem(SHOP_ITEMS_STORAGE_KEY);
    } catch (error) {
        throw new Error("CLEAR_ALL: " + error);
    }
}

async function updateItemStatus(id: string, status: FilterStatus): Promise<void> {
    const items = await getAllItems();
    const updatedItems = items.map(item =>
        item.id === id ? { ...item, status } : item
    );
    await saveItems(updatedItems);
}

export const shopItemsStorage = {
    getAllItems,
    getItemByStatus,
    addItem,
    removeItem,
    clearAll,
    updateItemStatus
}
