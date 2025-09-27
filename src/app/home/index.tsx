import { useState, useEffect } from "react";
import { Image, View, TouchableOpacity, Text, FlatList, Alert } from "react-native";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";

import { styles } from "./styles";
import { Filter } from "@/components/Filter";
import { FilterStatus } from "@/@types";
import { ShopItem } from "@/components/ShopItem";
import { shopItemsStorage, ItemStorage } from "@/storage/shopItemsStorage";

const FILTER_STATUS: FilterStatus[] = [
  FilterStatus.PENDING,
  FilterStatus.DONE,
];

const ITEMS = [
  { id: '1', status: FilterStatus.DONE, description: "Coffe" },
  { id: '2', status: FilterStatus.PENDING, description: "Milk" },
  { id: '3', status: FilterStatus.DONE, description: "Bread" },
  { id: '4', status: FilterStatus.PENDING, description: "Eggs" },
  { id: '5', status: FilterStatus.DONE, description: "Cheese" },
];

export function Home() {
  const [items, setItems] = useState<ItemStorage[]>([]);
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.DONE);
  const [description, setDescription] = useState('');

  async function handleAddItem() {
    if (!description.trim()) {
      return Alert.alert("New Item", "Please enter the item description.");
    }

    const newItem = {
      id: Math.random().toString().substring(2),
      description,
      status: FilterStatus.PENDING
    };

    await shopItemsStorage.addItem(newItem);
    await itemsByStatus();

    setDescription('');
    setFilter(FilterStatus.PENDING);

    Alert.alert("New Item", `Item "${newItem.description}" added successfully.`);
  }

  async function itemsByStatus() {
    try {
      const items = await shopItemsStorage.getItemByStatus(filter);
      setItems(items);
    } catch (error) {
      Alert.alert("Error", "Could not load items.");
    }
  }

  function handleRemoveItem(id: string) {
    try {
      Alert.alert("Remove Item", "Are you sure you want to remove this item?", [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Remove",
          onPress: async () => {
            await shopItemsStorage.removeItem(id);
            itemsByStatus();
          }
        }
      ]);
    } catch (error) {
      Alert.alert("Error", "Could not remove item.");
    }
  }

  function handleClearAll() {
    Alert.alert("Clear All", "Are you sure you want to clear all items?", [
      {
        text: "Cancel",
        style: "cancel"
      },
      {
        text: "Clear",
        onPress: onClear
      }
    ]);
  }

  async function onClear() {
    try {
      await shopItemsStorage.clearAll();
      setItems([]);
    } catch (error) {
      Alert.alert("Error", "Could not clear items.");
    }
  }

  async function handleToggleItemStatus(id: string, status: FilterStatus) {
    try {
      await shopItemsStorage.updateItemStatus(id, status);
      itemsByStatus();
    } catch (error) {
      Alert.alert("Error", "Could not update item status.");
    }
  }

  useEffect(() => {
    itemsByStatus();
  }, [filter]);

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/logo.png")}
        style={styles.logo}
      />

      <View style={styles.form}>
        <Input
          placeholder="What do you want to buy?"
          onChangeText={setDescription}
          value={description}
          autoCorrect={false}
        />
        <Button onPress={handleAddItem} title="Add Item" />
      </View>

      <View style={styles.content} >

        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter
              key={status}
              status={status}
              isActive={status === filter}
              onPress={() => setFilter(status)}
            />
          ))}
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearAll}
            disabled={items.length === 0}
          >
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ShopItem
              data={item}
              onRemove={() => handleRemoveItem(item.id)}
              onStatusChange={() => handleToggleItemStatus(item.id, item.status === FilterStatus.DONE ? FilterStatus.PENDING : FilterStatus.DONE)}
            />
          )}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => (
            <Text style={styles.empty}>
              No items added yet.
            </Text>
          )}
        />
      </View>
    </View>
  )
}