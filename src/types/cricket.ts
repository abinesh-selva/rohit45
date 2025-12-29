export interface PlayerFormatStats {
    matches: number;
    innings?: number;
    runs: number;
    ballsFaced?: number;
    average: number | string;
    strikeRate: number | string;
    isNotOut?: number;
    highestScore: string | number;
    centuries: number;
    fifties: number;
    fours?: number;
    sixes?: number;
    catches?: number;
    stumpings?: number;
    wickets?: number;
    bestBowling?: string;
    economy?: number | string;
    bowlingAverage?: number | string;
}

export interface Formats {
    test: PlayerFormatStats;
    odi: PlayerFormatStats;
    t20i: PlayerFormatStats;
    ipl: PlayerFormatStats;
}

export interface RohitSharmaStats {
    name: string;
    country: string;
    dateOfBirth: string;
    role: string;
    overall: {
        matches: number;
        runs: number;
        centuries: number;
        fifties: number;
    };
    formats: Formats;
    lastUpdated: string;
    source: string;
}

export interface CricketDataAPIResponse {
    data: {
        id: string;
        name: string;
        stats: Array<{
            fn: string; // Format Name (e.g., "Test", "One Day International")
            matchtype: string;
            m: number;
            inn: number;
            no: number;
            runs: number;
            hs: string;
            avg: number;
            bf: number;
            sr: number;
            "100": number;
            "50": number;
            "4s": number;
            "6s": number;
            ct: number;
            st: number;
        }>;
    };
}
