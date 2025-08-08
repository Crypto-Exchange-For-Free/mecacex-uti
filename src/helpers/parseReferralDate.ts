export const parseReferralDate = (dateStr: string): Date => {
  const friendDateStr = dateStr.split(' - ')[1];
  return new Date(friendDateStr);
};
