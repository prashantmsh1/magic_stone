import icons from "@/constants/icons";
import images from "@/constants/images";
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";

interface Props {
    onPress?: () => void;
}
export const Card = ({ onPress }: Props) => {
    return (
        <TouchableOpacity
            className="flex-col items-center flex-1 p-3 bg-white shadow-2xl rounded-xl shadow-gray-900"
            onPress={onPress}>
            <View className="relative flex flex-col items-start justify-center w-full ">
                <Image source={images.japan} className="w-full h-44 rounded-2xl" />

                <View className="absolute flex flex-row items-center px-2 bg-white rounded-full right-2 top-2 gap-x-1">
                    <Image source={icons.star} className=" size-3.5" />
                    <Text>4.8</Text>
                </View>
            </View>
            <View className="w-full ">
                <Text className="text-lg text-gray-900 font-rubik-medium">Cozy House</Text>
                <Text className="text-sm text-gray-800 ">123 Main St, Los Angeles</Text>
                <Text className="mt-1 text-gray-900 text-md font-rubik-bold">$850,000</Text>
            </View>
        </TouchableOpacity>
    );
};

export const FeaturedCard = ({ onPress }: Props) => {
    return (
        <TouchableOpacity className="relative flex flex-col items-start w-60 h-80">
            <Image source={images.japan} className=" size-full rounded-2xl" />
            <Image
                source={images.cardGradient}
                className="absolute bottom-0 size-full rounded-2xl"
            />

            <View className="absolute flex flex-row items-center px-2 bg-white rounded-full right-2 top-2 gap-x-1">
                <Image source={icons.star} className=" size-3.5" />
                <Text>4.4</Text>
            </View>

            <View className="absolute bottom-2 left-4">
                <Text className="text-lg text-gray-50 font-rubik-medium">Modern Apartment</Text>
                <Text className="text-sm text-gray-100 ">22 W 21st St, New York</Text>
                <Text className="mt-1 text-lg text-gray-50 font-rubik-bold">$1,200,000</Text>
            </View>
        </TouchableOpacity>
    );
};
