import { ArrowLeft } from "lucide-react-native";
import { TouchableOpacity, View } from "react-native";

interface BackButtonProps {
    handleGoBack: () => void;
    className?: string;
}
const BackButton = ({ handleGoBack, className }: BackButtonProps) => {
    return (
                    <TouchableOpacity 
                        onPress={handleGoBack}
                        className={`z-10 bg-green-100  p-2 active:bg-brown-100 ${className}`}
                    >
                        {/* @ts-ignore - color prop is valid but types don't recognize it */}
                        <ArrowLeft size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    
    )
}  

export { BackButton}