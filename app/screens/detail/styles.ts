import { colors } from '@config/colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.light_black,
    borderBottomWidth: 1,
    borderBottomColor: colors.border_black,
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    color: colors.primary_yellow,
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary_yellow,
  },
  scrollView: {
    flex: 1,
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
  detailsContainer: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
    backgroundColor: colors.light_black,
    borderRadius: 8,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary_yellow,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border_black,
    paddingBottom: 8,
  },
  filmItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border_black,
  },
  filmText: {
    fontSize: 14,
    color: colors.white,
  },
});
