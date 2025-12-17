import { AlertTriangle, X } from 'lucide-react-native';
import React, { FC } from 'react';
import { Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';

interface ConfirmDialogProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  medicineName?: string;
  isLoading?: boolean;
}

const ConfirmDialog: FC<ConfirmDialogProps> = ({
  visible,
  onClose,
  onConfirm,
  title = 'Confirmar Exclusão',
  message = 'Tem certeza que deseja excluir este medicamento?',
  medicineName,
  isLoading = false,
}) => {
  const handleConfirm = () => {
    onConfirm();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable 
        className="flex-1 bg-black/50 justify-center items-center p-4"
        onPress={onClose}
      >
        <Pressable 
          className="bg-white rounded-xl w-full max-w-md shadow-2xl"
          onPress={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <View className="p-6 border-b border-gray-100 bg-gradient-to-r from-red-50 to-orange-50 rounded-t-xl">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className="bg-red-600 rounded-full p-2 mr-3">
                  <AlertTriangle size={20} color="#FFFFFF" />
                </View>
                <View className="flex-1">
                  <Text className="text-xl font-bold text-red-900">
                    {title}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onClose}
                className="p-1 rounded-full active:bg-red-200"
                disabled={isLoading}
              >
                <X size={20} color="#DC2626" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Content */}
          <View className="p-6">
            <Text className="text-gray-700 text-base mb-4">
              {message}
            </Text>
            {/* {medicineName && (
              <View className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <Text className="text-gray-500 text-sm mb-1">Medicamento:</Text>
                <Text className="text-gray-900 font-semibold text-base">
                  {medicineName}
                </Text>
              </View>
            )} */}
            <Text className="text-gray-500 text-sm mt-4">
              Esta ação não poderá ser desfeita.
            </Text>
          </View>

          {/* Footer */}
          <View className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
            <View className="space-y-3 gap-2">
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleConfirm}
                disabled={isLoading}
                className={`py-3 px-6 rounded-lg flex-row items-center justify-center gap-2 ${
                  isLoading ? 'bg-red-400' : 'bg-red-600 active:bg-red-700'
                }`}
              >
                <Text className="text-white font-semibold text-base">
                  {isLoading ? 'Excluindo...' : 'Sim, Excluir'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onClose}
                disabled={isLoading}
                className="py-3 px-6 rounded-lg border border-gray-300 flex-row items-center justify-center gap-2 active:bg-gray-100"
              >
                <Text className="text-gray-700 font-semibold text-base">
                  Cancelar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export { ConfirmDialog };

