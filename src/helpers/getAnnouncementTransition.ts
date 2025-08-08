import { IArticleTranslation } from 'modules';

export const getAnnouncementTranslation = (
    language: string,
    translations: IArticleTranslation[],
): IArticleTranslation | undefined => {
    const translation = translations.find(translation => translation.language === language);
    if (translation) {
        return translation;
    }
    return translations.find(translation => translation.language === 'en');
};
