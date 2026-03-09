
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
const baseUrlAxios = process.env.NEXT_PUBLIC_BASE_URL as string
export const recipeApi = axios.create({
    baseURL: baseUrlAxios
})



interface Cosmetic {
    status: number;
    data: Data;
}

interface Data {
    br: Br[];
    tracks: Track[];
    instruments: Instrument[];
    cars: Car[];
    lego: Lego2[];
    legoKits: LegoKit[];
    beans: Bean2[];
}

interface Bean2 {
    id: string;
    cosmeticId: string;
    name: string;
    gender?: string;
    images: Bean;
    added: string;
}

interface LegoKit {
    id: string;
    name: string;
    type: Type;
    images: Images3;
    added: string;
    series?: Series;
}

interface Images3 {
    small: string;
    large?: string;
    wide?: string;
}

interface Lego2 {
    id: string;
    cosmeticId: string;
    images?: Lego;
    added: string;
    soundLibraryTags?: string[];
}

interface Car {
    id: string;
    vehicleId: string;
    name: string;
    description: string;
    type: Type;
    rarity: Type;
    images?: Images2;
    series?: Series;
    added: string;
}

interface Images2 {
    small?: string;
    large?: string;
}

interface Instrument {
    id: string;
    name: string;
    description: string;
    type: Type;
    rarity: Type;
    images: Bean;
    added: string;
    series?: Series;
}

interface Track {
    id: string;
    devName: string;
    title: string;
    artist: string;
    releaseYear: number;
    bpm: number;
    duration: number;
    difficulty: Difficulty;
    albumArt: string;
    added: string;
    album?: string;
    genres?: string[];
}

interface Difficulty {
    vocals: number;
    guitar: number;
    bass: number;
    plasticBass: number;
    drums: number;
    plasticDrums: number;
}

interface Br {
    id: string;
    name: string;
    description: string;
    type: Type;
    rarity: Type;
    series?: Series;
    set?: Set;
    introduction?: Introduction;
    images: Images;
    metaTags?: string[];
    added: string;
    showcaseVideo?: string;
    variants?: Variant[];
    customExclusiveCallout?: string;
    dynamicPakId?: string;
    unlockRequirements?: string;
    searchTags?: string[];
    builtInEmoteIds?: string[];
}

interface Variant {
    channel: string;
    type?: string;
    options: Option[];
}

interface Option {
    tag: string;
    name?: string;
    image: string;
    unlockRequirements?: string;
}

interface Images {
    smallIcon?: string;
    icon?: string;
    featured?: string;
    lego?: Lego;
    bean?: Bean;
    other?: Other;
}

interface Other {
    background?: string;
    coverart?: string;
    decal?: string;
}

interface Bean {
    small: string;
    large: string;
}

interface Lego {
    small: string;
    large: string;
    wide?: string;
}

interface Introduction {
    chapter: string;
    season: string;
    text: string;
    backendValue: number;
}

interface Set {
    value: string;
    text: string;
    backendValue: string;
}

interface Series {
    value: string;
    colors: string[];
    backendValue: string;
    image?: string;
}

interface Type {
    value: string;
    displayValue: string;
    backendValue: string;
}

const FetchCosmetic = async () => {
    const response = await recipeApi.get(`/v2/cosmetics`)
    return response?.data as Cosmetic
}

export const useFetchCosmetic = () => {
    return useQuery({
        queryFn: FetchCosmetic,
        queryKey: ["Fetch-Cosmetic"],
        staleTime: 3000,
    });
};
