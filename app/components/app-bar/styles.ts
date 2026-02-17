import { colors } from '@config/colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  header: {
    padding: 16,
    backgroundColor: colors.light_black,
    borderBottomWidth: 1,
    borderBottomColor: colors.border_black,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary_yellow,
    textAlign: 'center',
  },
});
