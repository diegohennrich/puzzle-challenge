import {
    ArrowRight,
    Eye,
    Lock,
    Mail,
    User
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
import { userSignUpUseCase } from '../../../Container/container';
import { useSignUp } from "./use-sign-up.hook";

const SignUpPage: React.FC = () => {
    const { handleAction, isLoading, control, handleBackToSignIn, errors, Controller } = useSignUp({ userSignUpUseCase });
 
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
                        <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
                            Create Account
                        </Text>

                        <Controller
                            control={control}
                            name="name"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <InputComponent
                                    label="Full Name"
                                    icon={<User size={20} color="#7A3E1D" />}
                                    placeholder="Enter your full name"
                                    autoCapitalize="words"
                                    autoCorrect={false}
                                    className="mb-4"
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    value={value}
                                    error={errors.name?.message}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <InputComponent
                                    label="Email"
                                    icon={<Mail size={20} color="#7A3E1D" />}
                                    placeholder="Enter your email"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    className="mb-4"
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    value={value}
                                    error={errors.email?.message}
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
                                    placeholder="Enter your password"
                                    secureTextEntry={true}
                                    className="mb-4"
                                    rightIcon={<Eye size={20} color="#6B7280" />}
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    value={value}
                                    error={errors.password?.message}
                                />
                            )}
                        />

                        <Controller
                            control={control}
                            name="confirmPassword"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <InputComponent
                                    label="Confirm Password"
                                    icon={<Lock size={20} color="#7A3E1D" />}
                                    placeholder="Confirm your password"
                                    secureTextEntry={true}
                                    className="mb-4"
                                    rightIcon={<Eye size={20} color="#6B7280" />}
                                    onChangeText={onChange}
                                    onBlur={onBlur}
                                    value={value}
                                    error={errors.confirmPassword?.message}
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
                                    Creating account...
                                </Text>
                            ) : (
                                <>
                                    <Text className="text-white font-semibold text-base mr-2">
                                        Create Account
                                    </Text>
                                    <ArrowRight size={20} color="#FFFFFF" />
                                </>
                            )}
                        </TouchableOpacity>




                        <View className="pt-4 border-t border-gray-200">
                            <Text className="text-center text-gray-700 text-base mb-3">
                                Already have an account?
                            </Text>
                            <TouchableOpacity 
                                onPress={handleBackToSignIn}
                                className="bg-gray-30 py-3 px-6 rounded-lg border border-gray-200 active:bg-gray-100"
                            >
                                <Text className="text-center text-gray-700 font-semibold text-base">
                                    Login
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

 
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export { SignUpPage };
