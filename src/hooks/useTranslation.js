import { useAppContext } from '../context/AppContext';
import { translations } from '../i18n/translations';

export const useTranslation = () => {
  const { state: { language } } = useAppContext();
  return translations[language] || translations['en'];
};
