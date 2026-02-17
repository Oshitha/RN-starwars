import { colors } from '@config/colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: colors.light_black,
  },
  searchInput: {
    backgroundColor: colors.border_black,
    borderRadius: 8,
    padding: 12,
    color: colors.white,
    fontSize: 16,
  },
  createButton: {
    margin: 16,
    padding: 14,
    backgroundColor: colors.primary_yellow,
    borderRadius: 8,
    alignItems: 'center',
  },
  createButtonText: {
    color: colors.black,
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 16,
  },
  itemContainer: {
    backgroundColor: colors.light_black,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary_yellow,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary_yellow,
    marginBottom: 4,
  },
  itemSubtext: {
    fontSize: 14,
    color: colors.gray,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorText: {
    color: colors.red,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    padding: 12,
    backgroundColor: colors.primary_yellow,
    borderRadius: 8,
    paddingHorizontal: 24,
  },
  retryButtonText: {
    color: colors.black,
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.dark_gray,
    fontSize: 16,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});
