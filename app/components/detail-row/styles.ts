import { colors } from '@config/colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border_black,
  },
  detailLabel: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '600',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    color: colors.white,
    flex: 2,
    textAlign: 'right',
  },
});
