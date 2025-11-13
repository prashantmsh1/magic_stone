import { Card, FeaturedCard } from "@/components/Card";
import Filters from "@/components/Filters";
import Search from "@/components/Search";
import icons from "@/constants/icons";
import images from "@/constants/images";
import { useGlobalContext } from "@/lib/global-provider";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
    const { user } = useGlobalContext();
    return (
        <SafeAreaView className="h-full bg-white ">
            <FlatList
                showsVerticalScrollIndicator={false}
                data={[1, 2]}
                keyExtractor={(item) => item.toString()}
                numColumns={2}
                contentContainerClassName=" pb-32"
                columnWrapperClassName=" flex gap-5 px-5"
                renderItem={() => <Card />}
                ListHeaderComponent={
                    <View className="px-5 ">
                        <View className="flex flex-row items-center mt-2 ">
                            <View className="flex flex-row gap-x-2 ">
                                <Image
                                    source={{
                                        uri: user?.avatar,
                                    }}
                                    className="rounded-full size-12"
                                />
                                <View>
                                    <Text className="text-gray-500 text-md font-rubik">
                                        Welcome to Restate
                                    </Text>
                                    <Text className="text-base text-black-300 font-rubik-semibold ">
                                        Prashant
                                    </Text>
                                </View>
                            </View>
                            <Image source={icons.bell} className="ml-auto size-6" />
                        </View>

                        <Search />

                        <View className="my-5 ">
                            <View className="flex flex-row items-center justify-between ">
                                <Text className="text-xl font-rubik-medium">Featured</Text>
                                <TouchableOpacity>
                                    <Text className=" text-primary-300 font-rubik-semibold">
                                        See All
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <FlatList
                            data={[1, 2, 3]}
                            keyExtractor={(item) => item.toString()}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerClassName=" pb-2 flex flex-row gap-5"
                            renderItem={() => <FeaturedCard />}
                        />

                        <View className="my-5 ">
                            <View className="flex flex-row items-center justify-between ">
                                <Text className="text-xl font-rubik-medium">Our Recommedation</Text>
                                <TouchableOpacity>
                                    <Text className=" text-primary-300 font-rubik-medium">
                                        See All
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <Filters />
                        {/* <View className="flex flex-row flex-wrap justify-between gap-x-6 ">
                            <Card />
                            <Card />
                        </View> */}
                    </View>
                }
            />
        </SafeAreaView>
    );
}
