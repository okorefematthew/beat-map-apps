
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
const baseUrlAxios = process.env.NEXT_PUBLIC_BASE_URL as string
export const recipeApi = axios.create({
    baseURL: baseUrlAxios
})


interface MapType {
    status: number;
    data: Data;
}

interface Data {
    images: Images;
    pois: Pois[];
}

interface Pois {
    id: string;
    name: string;
    location: Location;
}

interface Location {
    x: number;
    y: number;
    z: number;
}

interface Images {
    blank: string;
    pois: string;
}



const FetchFurnitemap = async () => {
    const response = await recipeApi.get(`/v1/map`)
    return response?.data as MapType
}

export const useFetchFurnitemap = () => {
    return useQuery({
        queryFn: FetchFurnitemap,
        queryKey: ["Fetch-Furnitemap"],
        staleTime: 3000,
    });
};
