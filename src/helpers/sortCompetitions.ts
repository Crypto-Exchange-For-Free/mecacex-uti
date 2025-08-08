import { NewCompetition } from "modules";
import { getCompetitionStatus } from "./getComparetitionStatus";


export const sortCompetitions = (competitionList: NewCompetition[]): NewCompetition[] => {
    return competitionList?.map((competition) => {
        // Calculate and add the status to each competition object
        const now = new Date();
        const status = getCompetitionStatus(competition, now);

        // Add status to the competition object
        return { ...competition, status };
    })
    .sort((a, b) => {
        const statusPriority = { upcoming: 0, active: 1, ended: 2 };

        // Compare the status of the competitions
        if (statusPriority[a.status] < statusPriority[b.status]) return -1; // a comes first (upcoming)
        if (statusPriority[a.status] > statusPriority[b.status]) return 1;  // b comes first (upcoming)

        // If statuses are the same, compare based on startDate (earliest first)
        const startDateA = new Date(a.startDate).getTime();
        const startDateB = new Date(b.startDate).getTime();

        if (startDateA < startDateB) return -1; // a comes first (earliest start)
        if (startDateA > startDateB) return 1;  // b comes first (earliest start)

        // If startDate is the same, compare based on endDate (latest first)
        const endDateA = new Date(a.endDate).getTime();
        const endDateB = new Date(b.endDate).getTime();

        if (endDateA > endDateB) return -1; // a comes first (latest end)
        if (endDateA < endDateB) return 1;  // b comes first (latest end)

        return 0;  // If both dates are the same, no change in order
    });
};
