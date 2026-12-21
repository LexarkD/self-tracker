import React from 'react';
import { Text } from 'react-native';
import { View } from 'react-native-reanimated/lib/typescript/Animated';

function sum(a, b) {
  return a + b;
}

export const JestView: React.FC = () => {
  return (
    <View>
      <Text>Hello Jest</Text>;
    </View>
  );
};
