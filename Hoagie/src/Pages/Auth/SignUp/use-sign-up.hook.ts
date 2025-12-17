import * as Yup from 'yup';
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { ISignInPayload, ISignUpPayload } from '../../../Services/auth/auth.interface';
import { userLoginUseCase } from '../../../Container/container';
import { UserLoginUseCase } from '../../../Usecase/Auth/user-login.usecase';
import { useToastGlobal } from '../../../Components/Toast';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import { useState } from 'react';
import { useAsyncStorage } from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../../../Stores/use-auth.store';
import { UserSignUpUseCase } from '../../../Usecase/Auth/user-sign-up.usecase';


const SignUpSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
    confirmPassword: Yup.string().required("Confirm password is required").oneOf([Yup.ref("password")], "Passwords do not match"),
});

interface ISignUpForm {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

interface IUseSignUpProps {
    userSignUpUseCase: UserSignUpUseCase;
}

export function useSignUp({ userSignUpUseCase }: IUseSignUpProps) {
    const { showSuccess, showError, showWarning } = useToastGlobal();
    const navigation = useNavigation<NavigationProp<any>>();
    const [isLoading, setIsLoading] = useState(false);
    const { setUser } = useAuthStore()
    const { register, handleSubmit, formState: { errors }, control, setValue } = useForm<ISignUpForm>({
        resolver: yupResolver(SignUpSchema) as any,
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    const handleAction: SubmitHandler<ISignUpForm> = async (values) => {
       setIsLoading(true);
        try {
            const payload: ISignUpPayload = {
                name: values.name,
                email: values.email,
                password: values.password,
            }
            const response =   await userSignUpUseCase.handle(payload as ISignUpPayload);

            if (response.isFailure){
                showError(response.error?.message || 'Error creating account');
                return;
            }

            const result = response.getValue()

            if(result !== null) {
                setUser({
                    id: result._id,
                    name: result.name,
                    email: result.email,
                })

            }

            showSuccess('Account created successfully. Make login to continue');

            navigation.navigate('SignIn' as never);

        } catch (error) {
            console.log("error: ", error);
            
        } finally {
            setIsLoading(false);
        }
        
  
    }

    const handleBackToSignIn = () => {
        navigation.navigate('SignIn' as never);
    };


    return {
        handleAction: handleSubmit(handleAction),
        isLoading,
        control,
        handleBackToSignIn,
        errors,
        Controller
    }
}