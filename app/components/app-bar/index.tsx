import { Text, View } from 'react-native';
import { styles } from './styles';

interface AppBarProps {
  title: string;
}

export default function AppBar({ title }: AppBarProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}
