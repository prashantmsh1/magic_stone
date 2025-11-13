import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from "react-native";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { settings } from "@/constants/data";
import { useGlobalContext } from "@/lib/global-provider";
import { logout } from "@/lib/appwrite";

const SettingsItem = ({
    title,
    onPress,
    icon,
    textStyle,
    showArrow,
}: {
    title: string;
    onPress?: () => void;
    icon: any;
    textStyle?: any;
    showArrow?: boolean;
}) => {
    return (
        <TouchableOpacity
            className="flex flex-row items-center justify-between w-full px-4 py-4 mb-4 border border-gray-200 rounded-lg shadow-md shadow-gray-100"
            onPress={onPress}>
            <View className="flex flex-row items-center">
                <Image source={icon} className="w-6 h-6 mr-4" />
                <Text className="text-base font-rubik-regular text-black-300">{title}</Text>
            </View>

            {showArrow && <Image source={icons.rightArrow} className="w-5 h-5 " />}
        </TouchableOpacity>
    );
};

const Profile = () => {
    const { user, refetch } = useGlobalContext();

    const handleLogout = async () => {
        // Handle logout logic

        try {
            const result = await logout();
            if (result) {
                Alert.alert("Logout", "You have been logged out successfully.");
                refetch();
                // Successfully logged out
            } else {
                // Logout failed
                Alert.alert("Logout Failed", "Unable to logout. Please try again.");
            }
        } catch (error) {
            Alert.alert("Logout Failed", "Unable to logout. Please try again.");
        }
    };

    return (
        <SafeAreaView className="items-center justify-center flex-1 h-full bg-white">
            <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-32 px-7">
                <View className="flex flex-row items-center justify-between w-full mt-10">
                    <Text className="text-xl font-rubik-bold text-black-300">Profile </Text>
                    <Image source={icons.bell} className="w-6 h-6" />
                </View>

                <View className="flex items-center justify-center w-full mt-12 flow-row">
                    <View className="relative ">
                        <Image
                            source={{
                                uri: user?.avatar,
                            }}
                            className="rounded-full h-44 w-44"
                        />
                        <TouchableOpacity className="absolute right-0 p-1 bg-white rounded-full shadow-md bottom-12 shadow-gray-300">
                            <Image source={icons.edit} className=" size-9" />
                        </TouchableOpacity>

                        <Text className="mt-5 text-2xl text-center font-rubik-bold text-black-300">
                            {user?.name}
                        </Text>
                    </View>
                </View>
                <View className="flex flex-col mt-10 mb-4 ">
                    {settings.slice(0, 2).map((item, index) => (
                        <SettingsItem key={index} {...item} />
                    ))}

                    <View className="w-full h-px my-4 bg-gray-200" />

                    {settings.slice(2).map((item, index) => (
                        <SettingsItem key={index} {...item} />
                    ))}

                    <SettingsItem title="Logout" icon={icons.logout} onPress={handleLogout} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default Profile;
