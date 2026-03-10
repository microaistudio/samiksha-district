/**
 * Samiksha Dashboard - Mock Data for 12 HP Districts
 * Bilaspur marked as 'live', others as 'demo'
 */

export const HP_DISTRICTS = [
    {
        id: 'bilaspur',
        name: 'Bilaspur',
        isLive: true,
        population: 382056,
        blocks: 5,
        tehsils: 4,
        kpis: {
            grievancesOpen: 67,
            grievancesResolved: 23,
            slaBreached: 5,
            opdToday: 1247,
            bedOccupancy: 72,
            rainfall: 12.5,
            temperature: 14,
            roadClosures: 1
        },
        healthScore: 87,
        trend: 'up'
    },
    {
        id: 'shimla',
        name: 'Shimla',
        isLive: false,
        population: 814010,
        blocks: 11,
        tehsils: 7,
        kpis: {
            grievancesOpen: 124,
            grievancesResolved: 45,
            slaBreached: 12,
            opdToday: 2456,
            bedOccupancy: 68,
            rainfall: 8.2,
            temperature: 10,
            roadClosures: 3
        },
        healthScore: 82,
        trend: 'stable'
    },
    {
        id: 'kangra',
        name: 'Kangra',
        isLive: false,
        population: 1510075,
        blocks: 15,
        tehsils: 8,
        kpis: {
            grievancesOpen: 198,
            grievancesResolved: 67,
            slaBreached: 18,
            opdToday: 3876,
            bedOccupancy: 75,
            rainfall: 15.3,
            temperature: 16,
            roadClosures: 2
        },
        healthScore: 79,
        trend: 'down'
    },
    {
        id: 'mandi',
        name: 'Mandi',
        isLive: false,
        population: 999777,
        blocks: 10,
        tehsils: 6,
        kpis: {
            grievancesOpen: 145,
            grievancesResolved: 52,
            slaBreached: 9,
            opdToday: 2134,
            bedOccupancy: 71,
            rainfall: 11.8,
            temperature: 13,
            roadClosures: 1
        },
        healthScore: 84,
        trend: 'up'
    },
    {
        id: 'solan',
        name: 'Solan',
        isLive: false,
        population: 580320,
        blocks: 5,
        tehsils: 4,
        kpis: {
            grievancesOpen: 89,
            grievancesResolved: 34,
            slaBreached: 7,
            opdToday: 1567,
            bedOccupancy: 69,
            rainfall: 9.4,
            temperature: 15,
            roadClosures: 0
        },
        healthScore: 86,
        trend: 'stable'
    },
    {
        id: 'una',
        name: 'Una',
        isLive: false,
        population: 521057,
        blocks: 5,
        tehsils: 3,
        kpis: {
            grievancesOpen: 76,
            grievancesResolved: 28,
            slaBreached: 6,
            opdToday: 1234,
            bedOccupancy: 65,
            rainfall: 7.1,
            temperature: 18,
            roadClosures: 0
        },
        healthScore: 88,
        trend: 'up'
    },
    {
        id: 'hamirpur',
        name: 'Hamirpur',
        isLive: false,
        population: 454768,
        blocks: 6,
        tehsils: 4,
        kpis: {
            grievancesOpen: 58,
            grievancesResolved: 22,
            slaBreached: 4,
            opdToday: 987,
            bedOccupancy: 62,
            rainfall: 6.8,
            temperature: 17,
            roadClosures: 0
        },
        healthScore: 91,
        trend: 'up'
    },
    {
        id: 'chamba',
        name: 'Chamba',
        isLive: false,
        population: 519080,
        blocks: 7,
        tehsils: 5,
        kpis: {
            grievancesOpen: 112,
            grievancesResolved: 38,
            slaBreached: 15,
            opdToday: 1089,
            bedOccupancy: 58,
            rainfall: 22.4,
            temperature: 8,
            roadClosures: 5
        },
        healthScore: 74,
        trend: 'down'
    },
    {
        id: 'kullu',
        name: 'Kullu',
        isLive: false,
        population: 437903,
        blocks: 5,
        tehsils: 4,
        kpis: {
            grievancesOpen: 93,
            grievancesResolved: 41,
            slaBreached: 8,
            opdToday: 1345,
            bedOccupancy: 66,
            rainfall: 18.6,
            temperature: 9,
            roadClosures: 2
        },
        healthScore: 81,
        trend: 'stable'
    },
    {
        id: 'sirmaur',
        name: 'Sirmaur',
        isLive: false,
        population: 530164,
        blocks: 6,
        tehsils: 4,
        kpis: {
            grievancesOpen: 84,
            grievancesResolved: 31,
            slaBreached: 7,
            opdToday: 1123,
            bedOccupancy: 64,
            rainfall: 10.2,
            temperature: 16,
            roadClosures: 1
        },
        healthScore: 83,
        trend: 'up'
    },
    {
        id: 'kinnaur',
        name: 'Kinnaur',
        isLive: false,
        population: 84121,
        blocks: 3,
        tehsils: 3,
        kpis: {
            grievancesOpen: 23,
            grievancesResolved: 12,
            slaBreached: 2,
            opdToday: 234,
            bedOccupancy: 45,
            rainfall: 5.1,
            temperature: 2,
            roadClosures: 4
        },
        healthScore: 78,
        trend: 'stable'
    },
    {
        id: 'lahaul-spiti',
        name: 'Lahaul & Spiti',
        isLive: false,
        population: 31564,
        blocks: 2,
        tehsils: 2,
        kpis: {
            grievancesOpen: 12,
            grievancesResolved: 8,
            slaBreached: 1,
            opdToday: 98,
            bedOccupancy: 38,
            rainfall: 2.3,
            temperature: -4,
            roadClosures: 6
        },
        healthScore: 72,
        trend: 'down'
    }
];

// Aggregate state-level stats
export const STATE_SUMMARY = {
    totalPopulation: HP_DISTRICTS.reduce((sum, d) => sum + d.population, 0),
    totalDistricts: HP_DISTRICTS.length,
    liveDistricts: HP_DISTRICTS.filter(d => d.isLive).length,
    totalGrievancesOpen: HP_DISTRICTS.reduce((sum, d) => sum + d.kpis.grievancesOpen, 0),
    totalGrievancesResolved: HP_DISTRICTS.reduce((sum, d) => sum + d.kpis.grievancesResolved, 0),
    totalSlaBreached: HP_DISTRICTS.reduce((sum, d) => sum + d.kpis.slaBreached, 0),
    totalOpdToday: HP_DISTRICTS.reduce((sum, d) => sum + d.kpis.opdToday, 0),
    avgBedOccupancy: Math.round(HP_DISTRICTS.reduce((sum, d) => sum + d.kpis.bedOccupancy, 0) / HP_DISTRICTS.length),
    avgHealthScore: Math.round(HP_DISTRICTS.reduce((sum, d) => sum + d.healthScore, 0) / HP_DISTRICTS.length),
    roadClosures: HP_DISTRICTS.reduce((sum, d) => sum + d.kpis.roadClosures, 0)
};

// Top/Bottom performers
export const RANKINGS = {
    topPerformers: [...HP_DISTRICTS].sort((a, b) => b.healthScore - a.healthScore).slice(0, 3),
    needsAttention: [...HP_DISTRICTS].sort((a, b) => a.healthScore - b.healthScore).slice(0, 3)
};
