import { CompetitionDetail } from "modules";

export const getCompetitionStatus = (competition: CompetitionDetail, now: Date): 'upcoming' | 'active' | 'ended' => {
    const startDate = new Date(competition?.startDate);
    const endDate = new Date(competition?.endDate);

    if (now < startDate) {
        return 'upcoming';  // Competition hasn't started yet
    } else if (now >= startDate && now <= endDate) {
        return 'active';  // Competition is currently running
    } else {
        return 'ended';  // Competition has ended
    }
};