export interface Wish {
  id: string;
  name: string;
  message: string;
  status: 'Hadir' | 'Tidak Hadir';
  timestamp: string;
}

export interface InvitationDetails {
  brideName: string;
  brideFullName: string;
  brideParents: string;
  groomName: string;
  groomFullName: string;
  groomParents: string;
  date: string;
  dateFormatted: string;
  venueName: string;
  venueAddress: string;
  mapsLink: string;
  liveLink: string;
  dresscode: string[];
}
