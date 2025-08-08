import { KeyLanguage } from 'translations';

export interface Child {
  title: KeyLanguage;
  type: 'list' | 'default' | 'link';
  description?: KeyLanguage;
  list?: KeyLanguage[];
  ref?: string;
}

export interface ListingMock {
  children: Child[];
}

export const listingMock: ListingMock = {
  children: [
    {
      title: 'page.mobile.submitlisting.requirements.title',
      type: 'list',
      list: [
        'page.mobile.submitlisting.requirements.description1',
        'page.mobile.submitlisting.requirements.description2',
        'page.mobile.submitlisting.requirements.description3',
        'page.mobile.submitlisting.requirements.description4',
        'page.mobile.submitlisting.requirements.description5',
        'page.mobile.submitlisting.requirements.description6',
        'page.mobile.submitlisting.requirements.description7',
        'page.mobile.submitlisting.requirements.description8',
      ],
    },
    {
      title: 'page.mobile.submitlisting.whatYouGet.title',
      type: 'list',
      list: [
        'page.mobile.submitlisting.whatYouGet.description1',
        'page.mobile.submitlisting.whatYouGet.description2',
        'page.mobile.submitlisting.whatYouGet.description3',
        'page.mobile.submitlisting.whatYouGet.description4',
        'page.mobile.submitlisting.whatYouGet.description5',
        'page.mobile.submitlisting.whatYouGet.description6',
      ],
    },
    {
      title: 'page.mobile.submitlisting.integrationTimeframe.title',
      type: 'list',
      list: [
        'page.mobile.submitlisting.integrationTimeframe.description1',
        'page.mobile.submitlisting.integrationTimeframe.description2',
        'page.mobile.submitlisting.integrationTimeframe.description3',
        'page.mobile.submitlisting.integrationTimeframe.description4',
      ],
    },
    {
      title: 'page.mobile.submitlisting.ammService.title',
      type: 'default',
      description: 'page.mobile.submitlisting.ammService.description',
    },
    {
      title: 'page.mobile.submitlisting.ammInfoLink.title',
      type: 'link',
      ref: '#',
    },
    {
      title: 'page.mobile.submitlisting.liquidityPoolInfoLink.title',
      type: 'link',
      ref: '#',
    },
    {
      title: 'page.mobile.submitlisting.advancedAmmService.title',
      type: 'default',
      description: 'page.mobile.submitlisting.advancedAmmService.description',
    },
    {
      title: 'page.mobile.submitlisting.unmanagedAccount.title',
      type: 'default',
      description: 'page.mobile.submitlisting.unmanagedAccount.description',
    },
    {
      title: 'page.mobile.submitlisting.managedAccount.title',
      type: 'default',
      description: 'page.mobile.submitlisting.managedAccount.description',
    },
    {
      title: 'page.mobile.submitlisting.ohoInfoLink.title',
      type: 'link',
      ref: '#',
    },
    {
      title: 'page.mobile.submitlisting.customApiProgramming.title',
      type: 'default',
      description: 'page.mobile.submitlisting.customApiProgramming.description',
    },
  ],
};
