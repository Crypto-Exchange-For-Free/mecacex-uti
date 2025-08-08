export const parseTags = (tags: string): string[] => {
    try {
        return JSON.parse(tags) || [];
    } catch (error) {
        return [];
    }
};
