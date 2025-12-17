import * as Yup from 'yup';
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { ISignInPayload } from '../../../Services/auth/auth.interface';
import { userLoginUseCase } from '../../../Container/container';
import { UserLoginUseCase } from '../../../Usecase/Auth/user-login.usecase';
import { useToastGlobal } from '../../../Components/Toast';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@react-navigation/native';
import { useState } from 'react';
import { useAsyncStorage } from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../../../Stores/use-auth.store';


const SignInSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
});

interface ISignInForm {
    email: string;
    password: string;
}

interface IUseSignInProps {
    userLoginUseCase: UserLoginUseCase;
}

export function useSignIn({ userLoginUseCase }: IUseSignInProps) {
    const { showSuccess, showError, showWarning } = useToastGlobal();
    const navigation = useNavigation<NavigationProp<any>>();
    const [isLoading, setIsLoading] = useState(false);
    const { setUser, setToken } = useAuthStore()
    const { register, handleSubmit, formState: { errors }, control, setValue } = useForm<ISignInForm>({
        resolver: yupResolver(SignInSchema) as any,
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const handleAction: SubmitHandler<ISignInForm> = async (values) => {
       setIsLoading(true);
        try {
            const payload: ISignInPayload = {
                email: values.email,
                password: values.password,
            }
            const response =   await userLoginUseCase.handle(payload as ISignInPayload);

            if (response.isFailure){
                showError(response.error?.message || 'Error creating account');
                return;
            }

            const result = response.getValue()

            if(result !== null) {
                setUser({
                    id: result.user._id,
                    name: result.user.name,
                    email: result.user.email,
                })

                setToken(result.token)

            }

            showSuccess('Login successfully');

   

        } catch (error) {
            console.log("error: ", error);
            
        } finally {
            setIsLoading(false);
        }
        
  
    }

    const handleGoToSignUp = () => {
        navigation.navigate('SignUp' as never);
    };


    return {
        handleAction: handleSubmit(handleAction),
        isLoading,
        control,
        handleGoToSignUp,
        errors,
        Controller
    }
}