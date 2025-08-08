export enum AnnouncementSidebarKey {
	ALL = 'all',
	NEW_LISTINGS = 'new-listings',
	EVENT_NEWS = 'event-news',
	MAINTENANCE_NEWS = 'maintenance-news',
	DELISTINGS = 'delistings',
}


export interface AnnouncementSidebarItem {
	key: AnnouncementSidebarKey;
	label: string;
}

export type AnnouncementSideBarsType = {
	[key in AnnouncementSidebarKey]: string;
};

export const columns = [
	{
		Header: 'Headline',
		accessor: 'headline',
	},
	{
		Header: 'Description',
		accessor: 'description',
	},
	{
		Header: 'Date',
		accessor: 'published_at',
		Cell: ({ value }) => new Date(value).toLocaleDateString(),
	},
	{
		Header: 'Priority',
		accessor: 'priority',
	},
];
