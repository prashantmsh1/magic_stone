import { View, Text, Image, TextInput } from "react-native";
import React, { useState } from "react";
import { useLocalSearchParams, usePathname } from "expo-router";
import icons from "@/constants/icons";
import { useDebouncedCallback } from "use-debounce";
import { useExpoRouter } from "expo-router/build/global-state/router-store";

const Search = () => {
    const path = usePathname();

    const params = useLocalSearchParams();
    const router = useExpoRouter();
    const [search, setSearch] = useState<string>("");

    const debouncedSearch = useDebouncedCallback(
        (text: string) => router.setParams({ query: text }),
        300
    );

    const handleSearch = (text: string) => {
        setSearch(text);
    };
    return (
        <View className="flex items-center w-full mt-5 border rounded-lg h-14 justaify-between flow-row bg-accent-100 border-primary-100">
            <View className="z-50 flex flex-row items-center justify-start flex-1 ">
                <Image source={icons.search} className="w-5 h-5 mr-2 tint-gray-400" />
                <TextInput
                    placeholder="Search"
                    value={search}
                    onChangeText={handleSearch}
                    className="flex-1 text-xl text-gray-900 bg-transparent border-b border-transparent focus:border-primary-100 focus:outline-none"
                />
            </View>
        </View>
    );
};

export default Search;
