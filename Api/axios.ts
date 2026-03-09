
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
const baseUrlAxios = process.env.NEXT_PUBLIC_BASE_URL as string
export const recipeApi = axios.create({
    baseURL: baseUrlAxios
})



interface Furnittes {
  status: number;
  data: Datum[];
}

interface Datum {
  id: string;
  name: string;
  subName?: string;
  description?: string;
  gameType?: string;
  minPlayers: number;
  maxPlayers: number;
  maxTeams: number;
  maxTeamSize: number;
  maxSquads: number;
  maxSquadSize: number;
  isDefault: boolean;
  isTournament: boolean;
  isLimitedTimeMode: boolean;
  isLargeTeamGame: boolean;
  accumulateToProfileStats: boolean;
  path: string;
  added: string;
  ratingType?: string;
  gameplayTags?: string[];
  images?: Images;
}

interface Images {
  showcase: string;
  missionIcon: string;
}






const FetchFurnite = async () => {
    const response = await recipeApi.get(`/v1/playlists`)
    return response?.data as Furnittes
}

export const useFetchFurnite = () => {
    return useQuery({
        queryFn: FetchFurnite,
        queryKey: ["Fetch-Furnite"],
        staleTime: 3000,
    });
};
