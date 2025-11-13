import { Tabs } from "expo-router";
import React from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";
import icons from "@/constants/icons";

const TabIcon = ({
    focused,
    icon,
    title,
}: {
    focused: boolean;
    icon: ImageSourcePropType;
    title: string;
}) => (
    <View className={`flex items-center justify-center mt-4 rounded-full ${focused ? "" : ""}`}>
        <View className={`rounded-full w-14 h-12 items-center justify-center ${focused ? "" : ""}`}>
            <Image
                source={icon}
                tintColor={focused ? "#0061FF" : "#666876"}
                resizeMode="contain"
                className="w-5 h-5"
            />
            <View className="">
                <Text
                    className={`text-sm  ${
                        focused ? "text-primary-300  font-rubik-medium" : "text-gray-400 font-rubik"
                    }`}>
                    {title}
                </Text>
            </View>
        </View>
    </View>
);

const TabsLayout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarStyle: {
                    backgroundColor: "white",
                    position: "absolute",
                    borderTopColor: "#0061FF1A",
                    borderTopWidth: 1,
                    minHeight: 60,
                },
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={icons.home} title="Home" />
                    ),
                }}
            />
            <Tabs.Screen
                name="explore"
                options={{
                    title: "Explore",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={icons.search} title="Explore" />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={icons.person} title="Profile" />
                    ),
                }}
            />
        </Tabs>
    );
};

export default TabsLayout;
