export interface Ward {
  name: string;
  beds: number;
  type: string;
}

export interface Hospital {
  id: number;
  name: string;
  location: string;
  image: string;
  beds: number;
  rating: number;
  distance: number;
  departments: string[];
  wards: Ward[]; // ✅ array of wards
}
