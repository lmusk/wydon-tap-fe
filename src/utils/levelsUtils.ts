const LEVELS: any = {
    1: {
        name: 'Audemars Piguet 26420',
        icon: '01',
        glowColor: '#9BCAFF80',
        nextLevelGold: 150e3
    },
    2: {
        name: 'Lamborghini Urus Performante',
        icon: '02',
        glowColor: '#6C3726',
        nextLevelGold: 300e3
    },
    3: {
        name: 'Richard Mille RM010',
        icon: '03',
        glowColor: '#566A78',
        nextLevelGold: 450e3
    },
    4: {
        name: 'Audi R8 Spider',
        icon: '04',
        glowColor: '#463716',
        nextLevelGold: 600e3
    },
    5: {
        name: 'Hermes Kelly Idole',
        icon: '05',
        glowColor: '#475575',
        nextLevelGold: 750e3
    },
    6: {
        name: 'Rolex Submariner Date 52876',
        icon: '06',
        glowColor: '#8875B4',
        nextLevelGold: 900e3
    },
    7: {
        name: 'Bentley Continental GT',
        icon: '07',
        glowColor: '#5E342A',
        nextLevelGold: 1050e3
    },
    8: {
        name: 'Hermes Birkin Faubourg 20',
        icon: '08',
        glowColor: '#374554',
        nextLevelGold: 1200e3
    },
    9: {
        name: 'Audemars Piguet 16202',
        icon: '09',
        glowColor: '#475580',
        nextLevelGold: 1350e3
    },
    10: {
        name: 'Ferrari Portofino',
        icon: '10',
        glowColor: '#7C7FC3',
        nextLevelGold: 1500e3
    },
    11: {
        name: 'Patek Philippe Nautilus 3711/1G 001',
        icon: '11',
        glowColor: '#0297B4',
        nextLevelGold: 1650e3
    },
    12: {
        name: 'Porsche Carrera GTS',
        icon: '12',
        glowColor: '#0297B4',
        nextLevelGold: 1800e3
    },
    13: {
        name: 'Patek Philippe 5711/1A-014 Unworn',
        icon: '13',
        glowColor: '#0297B4',
        nextLevelGold: 1950e3
    },
    14: {
        name: 'Ferrari 296 GTB',
        icon: '14',
        glowColor: '#0297B4',
        nextLevelGold: 2100e3
    },
    15: {
        name: 'Patek Philippe Aquanaut 53322/300R...',
        icon: '15',
        glowColor: '#0297B4',
        nextLevelGold: 2250e3
    },
    16: {
        name: 'Aston Martin DBS Superleggera',
        icon: '16',
        glowColor: '#0297B4',
        nextLevelGold: 2400e3
    },
    17: {
        name: 'Ferrari F8 Tributo Spyder',
        icon: '17',
        glowColor: '#0297B4',
        nextLevelGold: 2550e3
    },
    18: {
        name: 'Lamborghini Huracan Evo',
        icon: '18',
        glowColor: '#0297B4',
        nextLevelGold: 2700e3
    },
    19: {
        name: 'Lamborghini Huracan Performante',
        icon: '19',
        glowColor: '#0297B4',
        nextLevelGold: 2850e3
    },
    20: {
        name: 'Porsche 911 GT3',
        icon: '20',
        glowColor: '#0297B4',
        nextLevelGold: 3000e3
    }
    // 21: {
    //   name: "Gucci Dionysus",
    //   icon: "21",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 3250e3,
    // },
    // 22: {
    //   name: "Gucci Marmont",
    //   icon: "22",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 3500e3,
    // },
    // 23: {
    //   name: "Prada Saffiano",
    //   icon: "23",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 3750e3,
    // },
    // 24: {
    //   name: "Dior Book Tote",
    //   icon: "24",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 4000e3,
    // },
    // 25: {
    //   name: "Balenciaga Hourglass x Adidas",
    //   icon: "25",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 4250e3,
    // },
    // 26: {
    //   name: "Chanel Mini Classic",
    //   icon: "26",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 4500e3,
    // },
    // 27: {
    //   name: "Hermés Birkin 25",
    //   icon: "27",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 4750e3,
    // },
    // 28: {
    //   name: "Hermés Kelly 28",
    //   icon: "28",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 5000e3,
    // },
    // 29: {
    //   name: "Hermés Kelly Idole",
    //   icon: "29",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 5250e3,
    // },
    // 30: {
    //   name: "Hermés Birkin Faubourg",
    //   icon: "30",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 5500e3,
    // },
    // /// AGGIORNA DA QUI I MIN MAx
    // 31: {
    //   name: "Audi RS3",
    //   icon: "31",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 6_000_000,
    // },
    // 32: {
    //   name: "Range Rover Sport",
    //   icon: "32",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 7_000_000,
    // },
    // 33: {
    //   name: "Maserati Grecale Trofeo",
    //   icon: "33",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 9_000_000,
    // },
    // 34: {
    //   name: "Audi RSQ8",
    //   icon: "34",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 13_000_000,
    // },
    // 35: {
    //   name: "Mercedes-Benz SL 63 AMG",
    //   icon: "35",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 21_000_000,
    // },
    // 36: {
    //   name: "Mercedes-Benz G Class 63 AMG",
    //   icon: "36",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 37_000_000,
    // },
    // 37: {
    //   name: "Aston Martin Vantage",
    //   icon: "37",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 69_000_000,
    // },
    // 38: {
    //   name: "Porsche 911 Cabrio",
    //   icon: "38",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 133_000_000,
    // },
    // 39: {
    //   name: "Lamborghini Urus",
    //   icon: "39",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 261_000_000,
    // },
    // 40: {
    //   name: "Lamborghini Urus Performante",
    //   icon: "40",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 517_000_000,
    // },
    // 41: {
    //   name: "Audi R8 Spider",
    //   icon: "41",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 1_029_000_000,
    // },
    // 42: {
    //   name: "Bentley Continental GT",
    //   icon: "42",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 2_053_000_000,
    // },
    // 43: {
    //   name: "Ferrari Portofino",
    //   icon: "43",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 4_101_000_000,
    // },
    // 44: {
    //   name: "Porsche Carrera GTS",
    //   icon: "44",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 8_197_000_000,
    // },
    // 45: {
    //   name: "Ferrari 296 GTB",
    //   icon: "45",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 16_389_000_000,
    // },
    // 46: {
    //   name: "Aston Martin DBS Superleggera",
    //   icon: "46",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 32_773_000_000,
    // },
    // 47: {
    //   name: "Ferrari F8 Spyder",
    //   icon: "47",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 65_541_000_000,
    // },
    // 48: {
    //   name: "Lamborghini Huracan EVO",
    //   icon: "48",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 131_077_000_000,
    // },
    // 49: {
    //   name: "Lamborghini Huracan Performante",
    //   icon: "49",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 262_149_000_000,
    // },
    // 50: {
    //   name: "Porsche 911 GT3",
    //   icon: "50",
    //   glowColor: "#0297B4",
    //   nextLevelGold: 524_293_000_000,
    // },
};

export const convertLevelIdToLevel = (levelId: number) => {
    return LEVELS[levelId];
};
