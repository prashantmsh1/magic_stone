import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { categories } from "@/constants/data";

const Filters = () => {
    const params = useLocalSearchParams<{ filter?: string }>();
    const router = useRouter();
    const [category, setCategory] = React.useState<string>(params.filter || "All");

    const handleCategoryChange = (newCategory: string) => {
        if (category === newCategory) {
            setCategory("All");

            router.setParams({ filter: "All" });
            return;
        }
        setCategory(newCategory);
        router.setParams({ filter: newCategory });
    };

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4 ">
            {categories.map((item, index) => (
                <TouchableOpacity key={index} onPress={() => handleCategoryChange(item.category)}>
                    <Text
                        className={`mr-4 text-md font-rubik-medium rounded-full min-w-12 text-center px-2 py-1 ${
                            category === item.category
                                ? " text-gray-50 bg-primary-300"
                                : "text-gray-500 bg-gray-100"
                        }`}>
                        {item.category}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

export default Filters;
