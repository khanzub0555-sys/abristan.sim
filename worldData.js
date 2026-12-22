// ABRISTAN Master World Data (Scalable: Country -> Region -> Sub-Region -> City)

export const WORLD_CONFIG = {
  countryName: "Saltanat-e-Jamhuriya Abristan",
  islandsEnabled: false, // Baad mein jab islands add karne honge tab true karenge
  activeStart: {
    regionId: "samayun",
    subRegionId: "samayun_core",
    cityId: "samayun_city"
  }
};

export const REGIONS = {
  samayun: {
    id: "samayun",
    name: "Samayun",
    themeColor: "#4f8a5b",
    subRegions: {
      centre: {
        id: "centre",
        name: "Centre",
        unlocked: false,
        cities: [{ id: "madinat_ul_fatah", name: "Madinat-Ul-Fatah", isNationalCapital: true }]
      },
      samayun_core: {
        id: "samayun_core",
        name: "Samayun",
        unlocked: true, // Phase 1 ka active starting sub-region
        cities: [
          {
            id: "samayun_city",
            name: "Samayun City",
            heritageName: "Old Samayun", // 100 saal baad automatic naam
            heritageYear: 100,
            foundedYear: 1,
            terrainType: "river_plains",
            river: "Samayun River"
          },
          {
            id: "new_samayun",
            name: "New Samayun",
            unlocked: false // Future expansion city
          }
        ]
      },
      zarah: {
        id: "zarah",
        name: "Zarah",
        unlocked: false,
        cities: [{ id: "zarah_city", name: "Zarah" }]
      },
      abriyah: {
        id: "abriyah",
        name: "Abriyah",
        unlocked: false,
        cities: [{ id: "abriyah_city", name: "Abriyah" }]
      },
      shaan: {
        id: "shaan",
        name: "Shaan",
        unlocked: false,
        cities: [{ id: "shaan_city", name: "Shaan City" }]
      }
    }
  },

  // Baaki 4 regions abhi single-unit placeholder hain (baad mein sub-regions mein split honge)
  al_nooriz: { id: "al_nooriz", name: "Al Nooriz", subRegions: {} },
  kohistan:  { id: "kohistan",  name: "Kohistan",  subRegions: {} },
  paristan:  { id: "paristan",  name: "Paristan",  subRegions: {} },
  zanooriz:  { id: "zanooriz",  name: "Zanooriz",  subRegions: {} }
};

/**
 * Current saal ke hisaab se city ka sahi naam aur era return karta hai.
 * Year 100 ke baad Samayun City -> "Old Samayun" ban jayega.
 */
export function getCityDisplayInfo(city, currentYear) {
  if (city.heritageYear && currentYear >= city.heritageYear) {
    return {
      displayName: city.heritageName,
      eraLabel: "Heritage Era • Oldest City"
    };
  }
  return {
    displayName: city.name,
    eraLabel: currentYear < 25 ? "Founding Era" : "Growth Era"
  };
}
