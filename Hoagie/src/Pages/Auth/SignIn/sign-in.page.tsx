import {
    ArrowRight,
    Eye,
    Lock,
    Mail
} from "lucide-react-native";
import React from "react";
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { InputComponent } from "../../../Components/Form/Input/input.component";
import { HeaderAuthComponent } from "../../../Components/HeaderAuth/header-auth.component";
import { LoaderComponent } from "../../../Components/Loader/loader.component";
import { userLoginUseCase } from "../../../Container/container";
import { useSignIn } from "./use-sign-in.hook";

const SignInPage: React.FC = () => {    
    const { handleAction, isLoading, control, handleGoToSignUp, errors, Controller } = useSignIn({ userLoginUseCase });

    return (
        <SafeAreaView className="flex-1 bg-brown-50">
            {isLoading && <LoaderComponent />}
            <StatusBar barStyle="light-content" backgroundColor="#7C3AED" />
            <KeyboardAvoidingView 
                className="flex-1" 
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView 
                    className="flex-1" 
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1 }}
                >

                    <HeaderAuthComponent />
                  

                    <View className="mx-4 -mt-8 bg-white rounded-xl shadow-2xl p-6 mb-6 border border-purple-200">
                       

    
                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <InputComponent
                                    label="Email"
                                    icon={<Mail size={20} color="#7A3E1D" />}
                                    placeholder="Type your email"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    className="mb-4"
                                    error={errors.email?.message}
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    value={value}
                                />
                            )}
                        />

               
                        <Controller
                            control={control}
                            name="password"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <InputComponent
                                    label="Password"
                                    icon={<Lock size={20} color="#7A3E1D" />}
                                    placeholder="Type your password"
                                    secureTextEntry={true}
                                    className="mb-4"
                                    
                                    error={errors.password?.message}
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    value={value}
                                />
                            )}
                        />


                        <TouchableOpacity
                            onPress={handleAction}
                            disabled={isLoading}
                            className={`
                                py-4 px-6 rounded-lg flex-row items-center justify-center mb-6
                                ${isLoading ? 'bg-gray-400' : 'bg-brown-100 active:bg-brown-100'}
                            `}
                        >
                            {isLoading ? (
                                <Text className="text-white font-semibold text-base">
                                    Logging in...
                                </Text>
                            ) : (
                                <>
                                    <Text className="text-white font-semibold text-base mr-2">
                                        Login
                                    </Text>
                                    <ArrowRight size={20} color="#FFFFFF" />
                                </>
                            )}
                        </TouchableOpacity>

                    
                        <View className="pt-4">
                            <Text className="text-center text-gray-700 text-base mb-3">
                                Don't have an account?
                            </Text>
                            <TouchableOpacity 
                                onPress={handleGoToSignUp}
                                className="bg-gray-30 py-3 px-6 rounded-lg border border-gray-200 active:bg-gray-100"
                            >
                                <Text className="text-center text-gray-700 font-semibold text-base">
                                    Create a free account
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                  
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export { SignInPage };
