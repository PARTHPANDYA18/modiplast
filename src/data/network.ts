export interface NetworkRegion {
  state: string;
  cities: string[];
}

export const networkData: NetworkRegion[] = [
  {
    state: 'Madhya Pradesh',
    cities: ['Bhopal', 'Indore', 'Dabra', 'Sheopur', 'Mandsaur', 'Nimbahera', 'Ratlam'],
  },
  {
    state: 'Karnataka',
    cities: ['Jorhat', 'Dibrugarh', 'Siliguri'],
  },
  {
    state: 'Goa',
    cities: ['Bangalore', 'Hubli'],
  },
  {
    state: 'West Bengal',
    cities: ['Goa'],
  },
  {
    state: 'Andhra Pradesh',
    cities: ['Asansol', 'Kolkata', 'Kharagpur', 'Raniganj'],
  },
  {
    state: 'South India',
    cities: ['Hyderabad', 'Vijayawada', 'Pondicherry', 'Karimnagar'],
  },
  {
    state: 'Uttar Pradesh',
    cities: ['Agra', 'Banaras', 'Lucknow', 'Kanpur'],
  },
  {
    state: 'Rajasthan',
    cities: [
      'Jaipur',
      'Bhilwara',
      'Chittorgarh',
      'Dungarpur',
      'Sumerpur',
      'Udaipur',
      'Jodhpur',
      'Kota',
      'Bikaner',
      'Sikar',
    ],
  },
  {
    state: 'Delhi',
    cities: ['Delhi'],
  },
  {
    state: 'Chhattisgarh',
    cities: ['Raipur', 'Raigarh', 'Bilaspur', 'Ranchi'],
  },
  {
    state: 'Punjab',
    cities: ['Ludhiana', 'Jalandhar', 'Amritsar'],
  },
  {
    state: 'Haryana',
    cities: ['Karnal', 'Sirsa', 'Hisar', 'Rewari'],
  },
  {
    state: 'Maharashtra',
    cities: [
      'Solapur',
      'Kolhapur',
      'Tembhurni',
      'Ahmednagar',
      'Vasai',
      'Mumbai',
      'Nashik',
      'Jalgaon',
      'Shahada',
      'Dhule',
    ],
  },
  {
    state: 'Gujarat',
    cities: [
      'Vadodara',
      'Surat',
      'Ahmedabad',
      'Rajkot',
      'Junagadh',
      'Surendranagar',
      'Halvad',
      'Mehsana',
      'Deesa',
      'Amreli',
      'Bhuj',
      'Patan',
      'Gandhidham',
      'Mahuva',
      'Wankaner',
    ],
  },
];
