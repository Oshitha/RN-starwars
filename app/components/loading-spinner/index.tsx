import { colors } from '@config/colors';
import { ActivityIndicator, Text, View } from 'react-native';
import { styles } from './styles';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  text?: string;
  color?: string;
}

export default function LoadingSpinner({ size = 'large', text, color = colors.primary_yellow }: LoadingSpinnerProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color} />
      {text && <Text style={styles.text}>{text}</Text>}
    </View>
  );
}
