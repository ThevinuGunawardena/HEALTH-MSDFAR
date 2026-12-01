export interface FishSpeciesItem {
    hsCode: string;
    category: string;
    scientificName: string;
    commonName: string;
    sinhalaName?: string;
    label: string;
    searchText: string;
}

/**
 * Master DFAR Fish, Crustaceans & Molluscs Species Catalog (HS 0302, 0304, 0306, 0307)
 * Includes Common Names, Scientific Names, HS Codes, Categories, and Sinhala Local Names.
 */
export const FISH_SPECIES_CATALOG: FishSpeciesItem[] = [
    {
        "hsCode": "0302 23",
        "category": "Sole",
        "scientificName": "Solea elongata",
        "commonName": "Sole",
        "sinhalaName": "",
        "label": "Sole — Solea elongata [0302 23]",
        "searchText": "Sole Sole Solea elongata 0302 23 Sole"
    },
    {
        "hsCode": "0302 29",
        "category": "Flat Fish (Others)",
        "scientificName": "Brachirus orientalis",
        "commonName": "Flat Fish (Others)",
        "sinhalaName": "",
        "label": "Flat Fish (Others) — Brachirus orientalis [0302 29]",
        "searchText": "Flat Fish (Others) Flat Fish (Others) Brachirus orientalis 0302 29 Flat Fish (Others)"
    },
    {
        "hsCode": "0302 29",
        "category": "Flat Fish (Others)",
        "scientificName": "Cynoglossus arel",
        "commonName": "Flat Fish (Others)",
        "sinhalaName": "",
        "label": "Flat Fish (Others) — Cynoglossus arel [0302 29]",
        "searchText": "Flat Fish (Others) Flat Fish (Others) Cynoglossus arel 0302 29 Flat Fish (Others)"
    },
    {
        "hsCode": "0302 29",
        "category": "Flat Fish (Others)",
        "scientificName": "Euryglossa orientalis",
        "commonName": "Flat Fish (Others)",
        "sinhalaName": "",
        "label": "Flat Fish (Others) — Euryglossa orientalis [0302 29]",
        "searchText": "Flat Fish (Others) Flat Fish (Others) Euryglossa orientalis 0302 29 Flat Fish (Others)"
    },
    {
        "hsCode": "0302 31",
        "category": "Albacore Tunas",
        "scientificName": "Thunnus alalunga",
        "commonName": "Albacore Tunas",
        "sinhalaName": "",
        "label": "Albacore Tunas — Thunnus alalunga [0302 31]",
        "searchText": "Albacore Tunas Albacore Tunas Thunnus alalunga 0302 31 Albacore Tunas"
    },
    {
        "hsCode": "0302 32",
        "category": "Yellow Fin Tuna",
        "scientificName": "Thunnus albacares",
        "commonName": "Yellowfin Tuna",
        "sinhalaName": "Kelawalla",
        "label": "Yellowfin Tuna — Thunnus albacares [0302 32] (Kelawalla)",
        "searchText": "Yellowfin Tuna Yellowfin Tuna Thunnus albacares 0302 32 Yellow Fin Tuna Kelawalla"
    },
    {
        "hsCode": "0302 33",
        "category": "Skipjack Tuna",
        "scientificName": "Katsuwonus pelamis",
        "commonName": "Skipjack Tuna / Stripe-bellied bonito",
        "sinhalaName": "Balaya",
        "label": "Skipjack Tuna / Stripe-bellied bonito — Katsuwonus pelamis [0302 33] (Balaya)",
        "searchText": "Skipjack Tuna / Stripe-bellied bonito Skipjack Tuna / Stripe-bellied bonito Katsuwonus pelamis 0302 33 Skipjack Tuna Balaya"
    },
    {
        "hsCode": "0302 34",
        "category": "Big eye Tuna",
        "scientificName": "Thunnus obesus",
        "commonName": "Bigeye Tuna",
        "sinhalaName": "Asgedi Kelawalla",
        "label": "Bigeye Tuna — Thunnus obesus [0302 34] (Asgedi Kelawalla)",
        "searchText": "Bigeye Tuna Bigeye Tuna Thunnus obesus 0302 34 Big eye Tuna Asgedi Kelawalla"
    },
    {
        "hsCode": "0302 39",
        "category": "Other Tunas",
        "scientificName": "Auxis thazard",
        "commonName": "Other Tunas",
        "sinhalaName": "",
        "label": "Other Tunas — Auxis thazard [0302 39]",
        "searchText": "Other Tunas Other Tunas Auxis thazard 0302 39 Other Tunas"
    },
    {
        "hsCode": "0302 39",
        "category": "Other Tunas",
        "scientificName": "Thunnus tonggol",
        "commonName": "Other Tunas",
        "sinhalaName": "",
        "label": "Other Tunas — Thunnus tonggol [0302 39]",
        "searchText": "Other Tunas Other Tunas Thunnus tonggol 0302 39 Other Tunas"
    },
    {
        "hsCode": "0302 41",
        "category": "Herrings",
        "scientificName": "",
        "commonName": "Herrings",
        "sinhalaName": "",
        "label": "Herrings [0302 41]",
        "searchText": "Herrings Herrings 0302 41 Herrings"
    },
    {
        "hsCode": "0302 43",
        "category": "Sardines",
        "scientificName": "Amblygaster sirm",
        "commonName": "Sardines",
        "sinhalaName": "",
        "label": "Sardines — Amblygaster sirm [0302 43]",
        "searchText": "Sardines Sardines Amblygaster sirm 0302 43 Sardines"
    },
    {
        "hsCode": "0302 43",
        "category": "Sardines",
        "scientificName": "Sardinella albella",
        "commonName": "Sardine",
        "sinhalaName": "Salaya",
        "label": "Sardine — Sardinella albella [0302 43] (Salaya)",
        "searchText": "Sardine Sardine Sardinella albella 0302 43 Sardines Salaya"
    },
    {
        "hsCode": "0302 43",
        "category": "Sardines",
        "scientificName": "Sardinella gibbosa",
        "commonName": "Goldstripe sardinella",
        "sinhalaName": "Salaya",
        "label": "Goldstripe sardinella — Sardinella gibbosa [0302 43] (Salaya)",
        "searchText": "Goldstripe sardinella Goldstripe sardinella Sardinella gibbosa 0302 43 Sardines Salaya"
    },
    {
        "hsCode": "0302 43",
        "category": "Sardines",
        "scientificName": "Sardinella longiceps",
        "commonName": "Indian oil sardine",
        "sinhalaName": "Salaya",
        "label": "Indian oil sardine — Sardinella longiceps [0302 43] (Salaya)",
        "searchText": "Indian oil sardine Indian oil sardine Sardinella longiceps 0302 43 Sardines Salaya"
    },
    {
        "hsCode": "0302 44",
        "category": "Mackerel",
        "scientificName": "",
        "commonName": "Mackerel",
        "sinhalaName": "",
        "label": "Mackerel [0302 44]",
        "searchText": "Mackerel Mackerel 0302 44 Mackerel"
    },
    {
        "hsCode": "0302 45",
        "category": "Jack and horse mackerel",
        "scientificName": "Trachurus spp.",
        "commonName": "Jack and horse mackerel",
        "sinhalaName": "",
        "label": "Jack and horse mackerel — Trachurus spp. [0302 45]",
        "searchText": "Jack and horse mackerel Jack and horse mackerel Trachurus spp. 0302 45 Jack and horse mackerel"
    },
    {
        "hsCode": "0302 45",
        "category": "Jack and horse mackerel",
        "scientificName": "Trachurus trachurus",
        "commonName": "Jack and horse mackerel",
        "sinhalaName": "",
        "label": "Jack and horse mackerel — Trachurus trachurus [0302 45]",
        "searchText": "Jack and horse mackerel Jack and horse mackerel Trachurus trachurus 0302 45 Jack and horse mackerel"
    },
    {
        "hsCode": "0302 46",
        "category": "Cobia",
        "scientificName": "Rachycentron canadum",
        "commonName": "Cobia",
        "sinhalaName": "",
        "label": "Cobia — Rachycentron canadum [0302 46]",
        "searchText": "Cobia Cobia Rachycentron canadum 0302 46 Cobia"
    },
    {
        "hsCode": "0302 47",
        "category": "Sword Fish",
        "scientificName": "Xiphias gladius",
        "commonName": "Swordfish",
        "sinhalaName": "Kappara",
        "label": "Swordfish — Xiphias gladius [0302 47] (Kappara)",
        "searchText": "Swordfish Swordfish Xiphias gladius 0302 47 Sword Fish Kappara"
    },
    {
        "hsCode": "0302 49",
        "category": "Other pelagic fish",
        "scientificName": "Euthynnus affinis",
        "commonName": "Kawakawa",
        "sinhalaName": "",
        "label": "Kawakawa — Euthynnus affinis [0302 49]",
        "searchText": "Kawakawa Kawakawa Euthynnus affinis 0302 49 Other pelagic fish"
    },
    {
        "hsCode": "0302 49",
        "category": "Other pelagic fish",
        "scientificName": "Istiompax indica",
        "commonName": "Black marlin",
        "sinhalaName": "",
        "label": "Black marlin — Istiompax indica [0302 49]",
        "searchText": "Black marlin Black marlin Istiompax indica 0302 49 Other pelagic fish"
    },
    {
        "hsCode": "0302 49",
        "category": "Other pelagic fish",
        "scientificName": "Istiophorus platypterus",
        "commonName": "Indo-Pacific sailfish",
        "sinhalaName": "Thalapath",
        "label": "Indo-Pacific sailfish — Istiophorus platypterus [0302 49] (Thalapath)",
        "searchText": "Indo-Pacific sailfish Indo-Pacific sailfish Istiophorus platypterus 0302 49 Other pelagic fish Thalapath"
    },
    {
        "hsCode": "0302 49",
        "category": "Other pelagic fish",
        "scientificName": "Makaira mazara",
        "commonName": "Indo-Pacific blue marlin",
        "sinhalaName": "",
        "label": "Indo-Pacific blue marlin — Makaira mazara [0302 49]",
        "searchText": "Indo-Pacific blue marlin Indo-Pacific blue marlin Makaira mazara 0302 49 Other pelagic fish"
    },
    {
        "hsCode": "0302 49",
        "category": "Other pelagic fish",
        "scientificName": "Pampus argenteus",
        "commonName": "Silver pomfret",
        "sinhalaName": "",
        "label": "Silver pomfret — Pampus argenteus [0302 49]",
        "searchText": "Silver pomfret Silver pomfret Pampus argenteus 0302 49 Other pelagic fish"
    },
    {
        "hsCode": "0302 49",
        "category": "Other pelagic fish",
        "scientificName": "Rastrelliger kanagurta",
        "commonName": "Indian mackerel",
        "sinhalaName": "Kumbalawa",
        "label": "Indian mackerel — Rastrelliger kanagurta [0302 49] (Kumbalawa)",
        "searchText": "Indian mackerel Indian mackerel Rastrelliger kanagurta 0302 49 Other pelagic fish Kumbalawa"
    },
    {
        "hsCode": "0302 49",
        "category": "Other pelagic fish",
        "scientificName": "Scomberomorus commerson",
        "commonName": "Narrow-barred Spanish mackerel",
        "sinhalaName": "Thora",
        "label": "Narrow-barred Spanish mackerel — Scomberomorus commerson [0302 49] (Thora)",
        "searchText": "Narrow-barred Spanish mackerel Narrow-barred Spanish mackerel Scomberomorus commerson 0302 49 Other pelagic fish Thora"
    },
    {
        "hsCode": "0302 49",
        "category": "Other pelagic fish",
        "scientificName": "Carcharhinus amblyrhynchos",
        "commonName": "Grey reef shark",
        "sinhalaName": "",
        "label": "Grey reef shark — Carcharhinus amblyrhynchos [0302 49]",
        "searchText": "Grey reef shark Grey reef shark Carcharhinus amblyrhynchos 0302 49 Other pelagic fish"
    },
    {
        "hsCode": "0302 71",
        "category": "Tilapias",
        "scientificName": "Oreochromis spp.",
        "commonName": "Tilapia",
        "sinhalaName": "",
        "label": "Tilapia — Oreochromis spp. [0302 71]",
        "searchText": "Tilapia Tilapia Oreochromis spp. 0302 71 Tilapias"
    },
    {
        "hsCode": "0302 71",
        "category": "Tilapias",
        "scientificName": "Oreochromis niloticus",
        "commonName": "Nile tilapia",
        "sinhalaName": "",
        "label": "Nile tilapia — Oreochromis niloticus [0302 71]",
        "searchText": "Nile tilapia Nile tilapia Oreochromis niloticus 0302 71 Tilapias"
    },
    {
        "hsCode": "0302 71",
        "category": "Tilapias",
        "scientificName": "Oreochromis mossambicus",
        "commonName": "Mozambique tilapia",
        "sinhalaName": "",
        "label": "Mozambique tilapia — Oreochromis mossambicus [0302 71]",
        "searchText": "Mozambique tilapia Mozambique tilapia Oreochromis mossambicus 0302 71 Tilapias"
    },
    {
        "hsCode": "0302 73",
        "category": "Carp",
        "scientificName": "Catla catla",
        "commonName": "Catla",
        "sinhalaName": "",
        "label": "Catla — Catla catla [0302 73]",
        "searchText": "Catla Catla Catla catla 0302 73 Carp"
    },
    {
        "hsCode": "0302 73",
        "category": "Carp",
        "scientificName": "Labeo",
        "commonName": "Carp",
        "sinhalaName": "",
        "label": "Carp — Labeo [0302 73]",
        "searchText": "Carp Carp Labeo 0302 73 Carp"
    },
    {
        "hsCode": "0302 73",
        "category": "Carp",
        "scientificName": "Labeo rohita",
        "commonName": "Rohu",
        "sinhalaName": "",
        "label": "Rohu — Labeo rohita [0302 73]",
        "searchText": "Rohu Rohu Labeo rohita 0302 73 Carp"
    },
    {
        "hsCode": "0302 74",
        "category": "Eels",
        "scientificName": "",
        "commonName": "Eels",
        "sinhalaName": "",
        "label": "Eels [0302 74]",
        "searchText": "Eels Eels 0302 74 Eels"
    },
    {
        "hsCode": "0302 79",
        "category": "Other species of the Tilapia/Catfish/carp/Eel family",
        "scientificName": "Channa striata",
        "commonName": "Snakehead murrel",
        "sinhalaName": "",
        "label": "Snakehead murrel — Channa striata [0302 79]",
        "searchText": "Snakehead murrel Snakehead murrel Channa striata 0302 79 Other species of the Tilapia/Catfish/carp/Eel family"
    },
    {
        "hsCode": "0302 81",
        "category": "Dogfish & Other Sharks",
        "scientificName": "Scoliodon laticaudus",
        "commonName": "Spadenose shark",
        "sinhalaName": "",
        "label": "Spadenose shark — Scoliodon laticaudus [0302 81]",
        "searchText": "Spadenose shark Spadenose shark Scoliodon laticaudus 0302 81 Dogfish & Other Sharks"
    },
    {
        "hsCode": "0302 81",
        "category": "Dogfish & Other Sharks",
        "scientificName": "Rhizoprionodon acutus",
        "commonName": "Milk shark",
        "sinhalaName": "",
        "label": "Milk shark — Rhizoprionodon acutus [0302 81]",
        "searchText": "Milk shark Milk shark Rhizoprionodon acutus 0302 81 Dogfish & Other Sharks"
    },
    {
        "hsCode": "0302 82",
        "category": "Rays and Skates",
        "scientificName": "Dasyatis kuhlii",
        "commonName": "Bluespotted stingray",
        "sinhalaName": "",
        "label": "Bluespotted stingray — Dasyatis kuhlii [0302 82]",
        "searchText": "Bluespotted stingray Bluespotted stingray Dasyatis kuhlii 0302 82 Rays and Skates"
    },
    {
        "hsCode": "0302 82",
        "category": "Rays and Skates",
        "scientificName": "Raja mamillidens",
        "commonName": "Prickly skate",
        "sinhalaName": "",
        "label": "Prickly skate — Raja mamillidens [0302 82]",
        "searchText": "Prickly skate Prickly skate Raja mamillidens 0302 82 Rays and Skates"
    },
    {
        "hsCode": "0302 85",
        "category": "Seabream (Sparidae)",
        "scientificName": "Acanthopagrus berda",
        "commonName": "Goldsilk seabream",
        "sinhalaName": "",
        "label": "Goldsilk seabream — Acanthopagrus berda [0302 85]",
        "searchText": "Goldsilk seabream Goldsilk seabream Acanthopagrus berda 0302 85 Seabream (Sparidae)"
    },
    {
        "hsCode": "0302 85",
        "category": "Seabream (Sparidae)",
        "scientificName": "Acanthopagrus butcheri",
        "commonName": "Black bream",
        "sinhalaName": "",
        "label": "Black bream — Acanthopagrus butcheri [0302 85]",
        "searchText": "Black bream Black bream Acanthopagrus butcheri 0302 85 Seabream (Sparidae)"
    },
    {
        "hsCode": "0302 85",
        "category": "Seabream (Sparidae)",
        "scientificName": "Acanthopagrus latus",
        "commonName": "Yellowfin seabream",
        "sinhalaName": "",
        "label": "Yellowfin seabream — Acanthopagrus latus [0302 85]",
        "searchText": "Yellowfin seabream Yellowfin seabream Acanthopagrus latus 0302 85 Seabream (Sparidae)"
    },
    {
        "hsCode": "0302 85",
        "category": "Seabream (Sparidae)",
        "scientificName": "Acanthopagrus sp.",
        "commonName": "Seabream (Sparidae)",
        "sinhalaName": "",
        "label": "Seabream (Sparidae) — Acanthopagrus sp. [0302 85]",
        "searchText": "Seabream (Sparidae) Seabream (Sparidae) Acanthopagrus sp. 0302 85 Seabream (Sparidae)"
    },
    {
        "hsCode": "0302 85",
        "category": "Seabream (Sparidae)",
        "scientificName": "Diplodus sargus",
        "commonName": "White seabream",
        "sinhalaName": "",
        "label": "White seabream — Diplodus sargus [0302 85]",
        "searchText": "White seabream White seabream Diplodus sargus 0302 85 Seabream (Sparidae)"
    },
    {
        "hsCode": "0302 85",
        "category": "Seabream (Sparidae)",
        "scientificName": "Gnathodentex aurolineatus",
        "commonName": "Striped large-eye bream",
        "sinhalaName": "",
        "label": "Striped large-eye bream — Gnathodentex aurolineatus [0302 85]",
        "searchText": "Striped large-eye bream Striped large-eye bream Gnathodentex aurolineatus 0302 85 Seabream (Sparidae)"
    },
    {
        "hsCode": "0302 85",
        "category": "Seabream (Sparidae)",
        "scientificName": "Pagrus caeruleostictus",
        "commonName": "Bluespotted seabream",
        "sinhalaName": "",
        "label": "Bluespotted seabream — Pagrus caeruleostictus [0302 85]",
        "searchText": "Bluespotted seabream Bluespotted seabream Pagrus caeruleostictus 0302 85 Seabream (Sparidae)"
    },
    {
        "hsCode": "0302 85",
        "category": "Seabream (Sparidae)",
        "scientificName": "Rhabdosargus sarba",
        "commonName": "Goldlined seabream",
        "sinhalaName": "",
        "label": "Goldlined seabream — Rhabdosargus sarba [0302 85]",
        "searchText": "Goldlined seabream Goldlined seabream Rhabdosargus sarba 0302 85 Seabream (Sparidae)"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Ablennes hians",
        "commonName": "Flat needlefish",
        "sinhalaName": "",
        "label": "Flat needlefish — Ablennes hians [0302 89]",
        "searchText": "Flat needlefish Flat needlefish Ablennes hians 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthocybium solandri",
        "commonName": "Wahoo",
        "sinhalaName": "Sawara",
        "label": "Wahoo — Acanthocybium solandri [0302 89] (Sawara)",
        "searchText": "Wahoo Wahoo Acanthocybium solandri 0302 89 Others Sawara"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthurus mata",
        "commonName": "Surgeonfish",
        "sinhalaName": "",
        "label": "Surgeonfish — Acanthurus mata [0302 89]",
        "searchText": "Surgeonfish Surgeonfish Acanthurus mata 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthurus chirurgus",
        "commonName": "Surgeonfish",
        "sinhalaName": "",
        "label": "Surgeonfish — Acanthurus chirurgus [0302 89]",
        "searchText": "Surgeonfish Surgeonfish Acanthurus chirurgus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthurus dussumieri",
        "commonName": "Surgeonfish",
        "sinhalaName": "",
        "label": "Surgeonfish — Acanthurus dussumieri [0302 89]",
        "searchText": "Surgeonfish Surgeonfish Acanthurus dussumieri 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthurus monroviae",
        "commonName": "Surgeonfish",
        "sinhalaName": "",
        "label": "Surgeonfish — Acanthurus monroviae [0302 89]",
        "searchText": "Surgeonfish Surgeonfish Acanthurus monroviae 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthurus nigrofuscus",
        "commonName": "Surgeonfish",
        "sinhalaName": "",
        "label": "Surgeonfish — Acanthurus nigrofuscus [0302 89]",
        "searchText": "Surgeonfish Surgeonfish Acanthurus nigrofuscus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthurus sp.",
        "commonName": "Surgeonfish",
        "sinhalaName": "",
        "label": "Surgeonfish — Acanthurus sp. [0302 89]",
        "searchText": "Surgeonfish Surgeonfish Acanthurus sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthurus xanthopterus",
        "commonName": "Surgeonfish",
        "sinhalaName": "",
        "label": "Surgeonfish — Acanthurus xanthopterus [0302 89]",
        "searchText": "Surgeonfish Surgeonfish Acanthurus xanthopterus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Alectis indica",
        "commonName": "Alectis indica",
        "sinhalaName": "",
        "label": "Alectis indica [0302 89]",
        "searchText": "Alectis indica Alectis indica Alectis indica 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Aluterus monoceros",
        "commonName": "Aluterus monoceros",
        "sinhalaName": "",
        "label": "Aluterus monoceros [0302 89]",
        "searchText": "Aluterus monoceros Aluterus monoceros Aluterus monoceros 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Amblygaster sirm",
        "commonName": "Amblygaster sirm",
        "sinhalaName": "",
        "label": "Amblygaster sirm [0302 89]",
        "searchText": "Amblygaster sirm Amblygaster sirm Amblygaster sirm 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Amblygaster clupeoides",
        "commonName": "Amblygaster clupeoides",
        "sinhalaName": "",
        "label": "Amblygaster clupeoides [0302 89]",
        "searchText": "Amblygaster clupeoides Amblygaster clupeoides Amblygaster clupeoides 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Aprion",
        "commonName": "Aprion",
        "sinhalaName": "",
        "label": "Aprion [0302 89]",
        "searchText": "Aprion Aprion Aprion 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Aprion virescens",
        "commonName": "Green Jobfish",
        "sinhalaName": "Rathu Gal Malu",
        "label": "Green Jobfish — Aprion virescens [0302 89] (Rathu Gal Malu)",
        "searchText": "Green Jobfish Green Jobfish Aprion virescens 0302 89 Others Rathu Gal Malu"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Argyrosomus japonicus",
        "commonName": "Argyrosomus japonicus",
        "sinhalaName": "",
        "label": "Argyrosomus japonicus [0302 89]",
        "searchText": "Argyrosomus japonicus Argyrosomus japonicus Argyrosomus japonicus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Arius jella",
        "commonName": "Sea Catfish",
        "sinhalaName": "",
        "label": "Sea Catfish — Arius jella [0302 89]",
        "searchText": "Sea Catfish Sea Catfish Arius jella 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Arius maculatus",
        "commonName": "Sea Catfish",
        "sinhalaName": "",
        "label": "Sea Catfish — Arius maculatus [0302 89]",
        "searchText": "Sea Catfish Sea Catfish Arius maculatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Arius sp.",
        "commonName": "Sea Catfish",
        "sinhalaName": "",
        "label": "Sea Catfish — Arius sp. [0302 89]",
        "searchText": "Sea Catfish Sea Catfish Arius sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Atule mate",
        "commonName": "Atule mate",
        "sinhalaName": "",
        "label": "Atule mate [0302 89]",
        "searchText": "Atule mate Atule mate Atule mate 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Auxis rochei",
        "commonName": "Auxis rochei",
        "sinhalaName": "",
        "label": "Auxis rochei [0302 89]",
        "searchText": "Auxis rochei Auxis rochei Auxis rochei 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Auxis thazard",
        "commonName": "Auxis thazard",
        "sinhalaName": "",
        "label": "Auxis thazard [0302 89]",
        "searchText": "Auxis thazard Auxis thazard Auxis thazard 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Bolbometopon muricatum",
        "commonName": "Bolbometopon muricatum",
        "sinhalaName": "",
        "label": "Bolbometopon muricatum [0302 89]",
        "searchText": "Bolbometopon muricatum Bolbometopon muricatum Bolbometopon muricatum 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caesio cuning",
        "commonName": "Caesio cuning",
        "sinhalaName": "",
        "label": "Caesio cuning [0302 89]",
        "searchText": "Caesio cuning Caesio cuning Caesio cuning 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caesio xanthonota",
        "commonName": "Caesio xanthonota",
        "sinhalaName": "",
        "label": "Caesio xanthonota [0302 89]",
        "searchText": "Caesio xanthonota Caesio xanthonota Caesio xanthonota 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Canthidermis maculatus",
        "commonName": "Canthidermis maculatus",
        "sinhalaName": "",
        "label": "Canthidermis maculatus [0302 89]",
        "searchText": "Canthidermis maculatus Canthidermis maculatus Canthidermis maculatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Carangoides fulvoguttatus",
        "commonName": "Yellowspotted trevally",
        "sinhalaName": "",
        "label": "Yellowspotted trevally — Carangoides fulvoguttatus [0302 89]",
        "searchText": "Yellowspotted trevally Yellowspotted trevally Carangoides fulvoguttatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Carangoides gymnostethus",
        "commonName": "Bludger",
        "sinhalaName": "",
        "label": "Bludger — Carangoides gymnostethus [0302 89]",
        "searchText": "Bludger Bludger Carangoides gymnostethus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Carangoides malabaricus",
        "commonName": "Malabar trevally",
        "sinhalaName": "",
        "label": "Malabar trevally — Carangoides malabaricus [0302 89]",
        "searchText": "Malabar trevally Malabar trevally Carangoides malabaricus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Carangoides talamparoides",
        "commonName": "Imposter trevally",
        "sinhalaName": "",
        "label": "Imposter trevally — Carangoides talamparoides [0302 89]",
        "searchText": "Imposter trevally Imposter trevally Carangoides talamparoides 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx sp.",
        "commonName": "Caranx sp.",
        "sinhalaName": "",
        "label": "Caranx sp. [0302 89]",
        "searchText": "Caranx sp. Caranx sp. Caranx sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx crysos",
        "commonName": "Caranx crysos",
        "sinhalaName": "",
        "label": "Caranx crysos [0302 89]",
        "searchText": "Caranx crysos Caranx crysos Caranx crysos 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx fulvoguttatus",
        "commonName": "Caranx fulvoguttatus",
        "sinhalaName": "",
        "label": "Caranx fulvoguttatus [0302 89]",
        "searchText": "Caranx fulvoguttatus Caranx fulvoguttatus Caranx fulvoguttatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx heberi",
        "commonName": "Caranx heberi",
        "sinhalaName": "",
        "label": "Caranx heberi [0302 89]",
        "searchText": "Caranx heberi Caranx heberi Caranx heberi 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx hippos",
        "commonName": "Caranx hippos",
        "sinhalaName": "",
        "label": "Caranx hippos [0302 89]",
        "searchText": "Caranx hippos Caranx hippos Caranx hippos 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx ignobilis",
        "commonName": "Caranx ignobilis",
        "sinhalaName": "",
        "label": "Caranx ignobilis [0302 89]",
        "searchText": "Caranx ignobilis Caranx ignobilis Caranx ignobilis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx lugubris",
        "commonName": "Caranx lugubris",
        "sinhalaName": "",
        "label": "Caranx lugubris [0302 89]",
        "searchText": "Caranx lugubris Caranx lugubris Caranx lugubris 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx senegallus",
        "commonName": "Caranx senegallus",
        "sinhalaName": "",
        "label": "Caranx senegallus [0302 89]",
        "searchText": "Caranx senegallus Caranx senegallus Caranx senegallus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx sexfasciatus",
        "commonName": "Caranx sexfasciatus",
        "sinhalaName": "",
        "label": "Caranx sexfasciatus [0302 89]",
        "searchText": "Caranx sexfasciatus Caranx sexfasciatus Caranx sexfasciatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Cephalopholis aurantia",
        "commonName": "Cephalopholis aurantia",
        "sinhalaName": "",
        "label": "Cephalopholis aurantia [0302 89]",
        "searchText": "Cephalopholis aurantia Cephalopholis aurantia Cephalopholis aurantia 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Chanos chanos",
        "commonName": "Chanos chanos",
        "sinhalaName": "",
        "label": "Chanos chanos [0302 89]",
        "searchText": "Chanos chanos Chanos chanos Chanos chanos 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Cheilopogon furcatus",
        "commonName": "Cheilopogon furcatus",
        "sinhalaName": "",
        "label": "Cheilopogon furcatus [0302 89]",
        "searchText": "Cheilopogon furcatus Cheilopogon furcatus Cheilopogon furcatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Cheilopogon nigricans",
        "commonName": "Cheilopogon nigricans",
        "sinhalaName": "",
        "label": "Cheilopogon nigricans [0302 89]",
        "searchText": "Cheilopogon nigricans Cheilopogon nigricans Cheilopogon nigricans 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Chirocentrus dorab",
        "commonName": "Dorab Wolf-Herring",
        "sinhalaName": "Katuwalla",
        "label": "Dorab Wolf-Herring — Chirocentrus dorab [0302 89] (Katuwalla)",
        "searchText": "Dorab Wolf-Herring Dorab Wolf-Herring Chirocentrus dorab 0302 89 Others Katuwalla"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Chlorurus capistratoides",
        "commonName": "Chlorurus capistratoides",
        "sinhalaName": "",
        "label": "Chlorurus capistratoides [0302 89]",
        "searchText": "Chlorurus capistratoides Chlorurus capistratoides Chlorurus capistratoides 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Cociella crocodila",
        "commonName": "Cociella crocodila",
        "sinhalaName": "",
        "label": "Cociella crocodila [0302 89]",
        "searchText": "Cociella crocodila Cociella crocodila Cociella crocodila 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Coryphaena hippurus",
        "commonName": "Mahi-Mahi",
        "sinhalaName": "Wannawa",
        "label": "Mahi-Mahi — Coryphaena hippurus [0302 89] (Wannawa)",
        "searchText": "Mahi-Mahi Mahi-Mahi Coryphaena hippurus 0302 89 Others Wannawa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Ctenochaetus striatus",
        "commonName": "Ctenochaetus striatus",
        "sinhalaName": "",
        "label": "Ctenochaetus striatus [0302 89]",
        "searchText": "Ctenochaetus striatus Ctenochaetus striatus Ctenochaetus striatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Cypselurus poecilopterus",
        "commonName": "Cypselurus poecilopterus",
        "sinhalaName": "",
        "label": "Cypselurus poecilopterus [0302 89]",
        "searchText": "Cypselurus poecilopterus Cypselurus poecilopterus Cypselurus poecilopterus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Decapterus macarellus",
        "commonName": "Decapterus macarellus",
        "sinhalaName": "",
        "label": "Decapterus macarellus [0302 89]",
        "searchText": "Decapterus macarellus Decapterus macarellus Decapterus macarellus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Decapterus russelli",
        "commonName": "Indian Scad",
        "sinhalaName": "Linna",
        "label": "Indian Scad — Decapterus russelli [0302 89] (Linna)",
        "searchText": "Indian Scad Indian Scad Decapterus russelli 0302 89 Others Linna"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Drepane punctata",
        "commonName": "Drepane punctata",
        "sinhalaName": "",
        "label": "Drepane punctata [0302 89]",
        "searchText": "Drepane punctata Drepane punctata Drepane punctata 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Elagatis bipinnulata",
        "commonName": "Rainbow Runner",
        "sinhalaName": "Liyanaya",
        "label": "Rainbow Runner — Elagatis bipinnulata [0302 89] (Liyanaya)",
        "searchText": "Rainbow Runner Rainbow Runner Elagatis bipinnulata 0302 89 Others Liyanaya"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Eleutheronema tetradactylum",
        "commonName": "Eleutheronema tetradactylum",
        "sinhalaName": "",
        "label": "Eleutheronema tetradactylum [0302 89]",
        "searchText": "Eleutheronema tetradactylum Eleutheronema tetradactylum Eleutheronema tetradactylum 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Eleutheronema sp.",
        "commonName": "Eleutheronema sp.",
        "sinhalaName": "",
        "label": "Eleutheronema sp. [0302 89]",
        "searchText": "Eleutheronema sp. Eleutheronema sp. Eleutheronema sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Elopiformes",
        "commonName": "Elopiformes",
        "sinhalaName": "",
        "label": "Elopiformes [0302 89]",
        "searchText": "Elopiformes Elopiformes Elopiformes 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Elops machnata",
        "commonName": "Elops machnata",
        "sinhalaName": "",
        "label": "Elops machnata [0302 89]",
        "searchText": "Elops machnata Elops machnata Elops machnata 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus chlorostigma",
        "commonName": "Brownspotted Grouper",
        "sinhalaName": "Kossa",
        "label": "Brownspotted Grouper — Epinephelus chlorostigma [0302 89] (Kossa)",
        "searchText": "Brownspotted Grouper Brownspotted Grouper Epinephelus chlorostigma 0302 89 Others Kossa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus malabaricus",
        "commonName": "Malabar Grouper",
        "sinhalaName": "Kossa",
        "label": "Malabar Grouper — Epinephelus malabaricus [0302 89] (Kossa)",
        "searchText": "Malabar Grouper Malabar Grouper Epinephelus malabaricus 0302 89 Others Kossa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus undulosus",
        "commonName": "Epinephelus undulosus",
        "sinhalaName": "",
        "label": "Epinephelus undulosus [0302 89]",
        "searchText": "Epinephelus undulosus Epinephelus undulosus Epinephelus undulosus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus areolatus",
        "commonName": "Epinephelus areolatus",
        "sinhalaName": "",
        "label": "Epinephelus areolatus [0302 89]",
        "searchText": "Epinephelus areolatus Epinephelus areolatus Epinephelus areolatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus coeruleopunctatus",
        "commonName": "Epinephelus coeruleopunctatus",
        "sinhalaName": "",
        "label": "Epinephelus coeruleopunctatus [0302 89]",
        "searchText": "Epinephelus coeruleopunctatus Epinephelus coeruleopunctatus Epinephelus coeruleopunctatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus coioides",
        "commonName": "Orange-spotted Grouper",
        "sinhalaName": "Kossa",
        "label": "Orange-spotted Grouper — Epinephelus coioides [0302 89] (Kossa)",
        "searchText": "Orange-spotted Grouper Orange-spotted Grouper Epinephelus coioides 0302 89 Others Kossa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus epistictus",
        "commonName": "Epinephelus epistictus",
        "sinhalaName": "",
        "label": "Epinephelus epistictus [0302 89]",
        "searchText": "Epinephelus epistictus Epinephelus epistictus Epinephelus epistictus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus guttatus",
        "commonName": "Epinephelus guttatus",
        "sinhalaName": "",
        "label": "Epinephelus guttatus [0302 89]",
        "searchText": "Epinephelus guttatus Epinephelus guttatus Epinephelus guttatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus morio",
        "commonName": "Epinephelus morio",
        "sinhalaName": "",
        "label": "Epinephelus morio [0302 89]",
        "searchText": "Epinephelus morio Epinephelus morio Epinephelus morio 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Epinephelus tauvina",
        "commonName": "Epinephelus tauvina",
        "sinhalaName": "",
        "label": "Epinephelus tauvina [0302 89]",
        "searchText": "Epinephelus tauvina Epinephelus tauvina Epinephelus tauvina 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Etelis carbunculus",
        "commonName": "Etelis carbunculus",
        "sinhalaName": "",
        "label": "Etelis carbunculus [0302 89]",
        "searchText": "Etelis carbunculus Etelis carbunculus Etelis carbunculus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Etroplus suratensis",
        "commonName": "Etroplus suratensis",
        "sinhalaName": "",
        "label": "Etroplus suratensis [0302 89]",
        "searchText": "Etroplus suratensis Etroplus suratensis Etroplus suratensis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Genyonemus lineatus",
        "commonName": "Genyonemus lineatus",
        "sinhalaName": "",
        "label": "Genyonemus lineatus [0302 89]",
        "searchText": "Genyonemus lineatus Genyonemus lineatus Genyonemus lineatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Gerres oyena",
        "commonName": "Gerres oyena",
        "sinhalaName": "",
        "label": "Gerres oyena [0302 89]",
        "searchText": "Gerres oyena Gerres oyena Gerres oyena 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Gymnocranius aurolineatus",
        "commonName": "Gymnocranius aurolineatus",
        "sinhalaName": "",
        "label": "Gymnocranius aurolineatus [0302 89]",
        "searchText": "Gymnocranius aurolineatus Gymnocranius aurolineatus Gymnocranius aurolineatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Gymnocranius grandoculis",
        "commonName": "Gymnocranius grandoculis",
        "sinhalaName": "",
        "label": "Gymnocranius grandoculis [0302 89]",
        "searchText": "Gymnocranius grandoculis Gymnocranius grandoculis Gymnocranius grandoculis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Gymnocranius griseus",
        "commonName": "Gymnocranius griseus",
        "sinhalaName": "",
        "label": "Gymnocranius griseus [0302 89]",
        "searchText": "Gymnocranius griseus Gymnocranius griseus Gymnocranius griseus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Hemiramphus archipelagicus",
        "commonName": "Hemiramphus archipelagicus",
        "sinhalaName": "",
        "label": "Hemiramphus archipelagicus [0302 89]",
        "searchText": "Hemiramphus archipelagicus Hemiramphus archipelagicus Hemiramphus archipelagicus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Hemiramphus sp.",
        "commonName": "Hemiramphus sp.",
        "sinhalaName": "",
        "label": "Hemiramphus sp. [0302 89]",
        "searchText": "Hemiramphus sp. Hemiramphus sp. Hemiramphus sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Hemiramphus brasiliensis",
        "commonName": "Hemiramphus brasiliensis",
        "sinhalaName": "",
        "label": "Hemiramphus brasiliensis [0302 89]",
        "searchText": "Hemiramphus brasiliensis Hemiramphus brasiliensis Hemiramphus brasiliensis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Heteropriacanthus cruentatus",
        "commonName": "Heteropriacanthus cruentatus",
        "sinhalaName": "",
        "label": "Heteropriacanthus cruentatus [0302 89]",
        "searchText": "Heteropriacanthus cruentatus Heteropriacanthus cruentatus Heteropriacanthus cruentatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Hirundichthys coromandelensis",
        "commonName": "Hirundichthys coromandelensis",
        "sinhalaName": "",
        "label": "Hirundichthys coromandelensis [0302 89]",
        "searchText": "Hirundichthys coromandelensis Hirundichthys coromandelensis Hirundichthys coromandelensis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Ilisha megaloptera",
        "commonName": "Ilisha megaloptera",
        "sinhalaName": "",
        "label": "Ilisha megaloptera [0302 89]",
        "searchText": "Ilisha megaloptera Ilisha megaloptera Ilisha megaloptera 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Istiompax indica",
        "commonName": "Istiompax indica",
        "sinhalaName": "",
        "label": "Istiompax indica [0302 89]",
        "searchText": "Istiompax indica Istiompax indica Istiompax indica 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Istiophorus platypterus",
        "commonName": "Indo-Pacific Sailfish",
        "sinhalaName": "Thalapath",
        "label": "Indo-Pacific Sailfish — Istiophorus platypterus [0302 89] (Thalapath)",
        "searchText": "Indo-Pacific Sailfish Indo-Pacific Sailfish Istiophorus platypterus 0302 89 Others Thalapath"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Johnius borneensis",
        "commonName": "Johnius borneensis",
        "sinhalaName": "",
        "label": "Johnius borneensis [0302 89]",
        "searchText": "Johnius borneensis Johnius borneensis Johnius borneensis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Johnius osseus",
        "commonName": "Johnius osseus",
        "sinhalaName": "",
        "label": "Johnius osseus [0302 89]",
        "searchText": "Johnius osseus Johnius osseus Johnius osseus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lactarius lactarius",
        "commonName": "False Trevally",
        "sinhalaName": "Paraw",
        "label": "False Trevally — Lactarius lactarius [0302 89] (Paraw)",
        "searchText": "False Trevally False Trevally Lactarius lactarius 0302 89 Others Paraw"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lates calcarifer",
        "commonName": "Lates calcarifer",
        "sinhalaName": "",
        "label": "Lates calcarifer [0302 89]",
        "searchText": "Lates calcarifer Lates calcarifer Lates calcarifer 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Leiognathus equulus",
        "commonName": "Leiognathus equulus",
        "sinhalaName": "",
        "label": "Leiognathus equulus [0302 89]",
        "searchText": "Leiognathus equulus Leiognathus equulus Leiognathus equulus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Leiognathus sp.",
        "commonName": "Leiognathus sp.",
        "sinhalaName": "",
        "label": "Leiognathus sp. [0302 89]",
        "searchText": "Leiognathus sp. Leiognathus sp. Leiognathus sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Leiognathus splendens",
        "commonName": "Leiognathus splendens",
        "sinhalaName": "",
        "label": "Leiognathus splendens [0302 89]",
        "searchText": "Leiognathus splendens Leiognathus splendens Leiognathus splendens 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Leiostomus xanthurus",
        "commonName": "Leiostomus xanthurus",
        "sinhalaName": "",
        "label": "Leiostomus xanthurus [0302 89]",
        "searchText": "Leiostomus xanthurus Leiostomus xanthurus Leiostomus xanthurus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lepidocybium flavobrunneum",
        "commonName": "Lepidocybium flavobrunneum",
        "sinhalaName": "",
        "label": "Lepidocybium flavobrunneum [0302 89]",
        "searchText": "Lepidocybium flavobrunneum Lepidocybium flavobrunneum Lepidocybium flavobrunneum 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lepturacanthus savala",
        "commonName": "Ribbonfish / Hairtail",
        "sinhalaName": "Savalaya",
        "label": "Ribbonfish / Hairtail — Lepturacanthus savala [0302 89] (Savalaya)",
        "searchText": "Ribbonfish / Hairtail Ribbonfish / Hairtail Lepturacanthus savala 0302 89 Others Savalaya"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lethrinus",
        "commonName": "Emperor Fish",
        "sinhalaName": "Meevetiya",
        "label": "Emperor Fish — Lethrinus [0302 89] (Meevetiya)",
        "searchText": "Emperor Fish Emperor Fish Lethrinus 0302 89 Others Meevetiya"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lethrinus crocineus",
        "commonName": "Lethrinus crocineus",
        "sinhalaName": "",
        "label": "Lethrinus crocineus [0302 89]",
        "searchText": "Lethrinus crocineus Lethrinus crocineus Lethrinus crocineus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lethrinus lentjan",
        "commonName": "Lethrinus lentjan",
        "sinhalaName": "",
        "label": "Lethrinus lentjan [0302 89]",
        "searchText": "Lethrinus lentjan Lethrinus lentjan Lethrinus lentjan 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lethrinus nebulosus",
        "commonName": "Spangled Emperor",
        "sinhalaName": "Meevetiya",
        "label": "Spangled Emperor — Lethrinus nebulosus [0302 89] (Meevetiya)",
        "searchText": "Spangled Emperor Spangled Emperor Lethrinus nebulosus 0302 89 Others Meevetiya"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lethrinus obsoletus",
        "commonName": "Lethrinus obsoletus",
        "sinhalaName": "",
        "label": "Lethrinus obsoletus [0302 89]",
        "searchText": "Lethrinus obsoletus Lethrinus obsoletus Lethrinus obsoletus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lethrinus ornatus",
        "commonName": "Lethrinus ornatus",
        "sinhalaName": "",
        "label": "Lethrinus ornatus [0302 89]",
        "searchText": "Lethrinus ornatus Lethrinus ornatus Lethrinus ornatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lethrinus sp.",
        "commonName": "Lethrinus sp.",
        "sinhalaName": "",
        "label": "Lethrinus sp. [0302 89]",
        "searchText": "Lethrinus sp. Lethrinus sp. Lethrinus sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lethrinus xanthurus",
        "commonName": "Lethrinus xanthurus",
        "sinhalaName": "",
        "label": "Lethrinus xanthurus [0302 89]",
        "searchText": "Lethrinus xanthurus Lethrinus xanthurus Lethrinus xanthurus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Liza macrolepis",
        "commonName": "Liza macrolepis",
        "sinhalaName": "",
        "label": "Liza macrolepis [0302 89]",
        "searchText": "Liza macrolepis Liza macrolepis Liza macrolepis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Liza spp.",
        "commonName": "Liza spp.",
        "sinhalaName": "",
        "label": "Liza spp. [0302 89]",
        "searchText": "Liza spp. Liza spp. Liza spp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus argentimaculatus",
        "commonName": "Mangrove Red Snapper",
        "sinhalaName": "Rathu Gal Malu",
        "label": "Mangrove Red Snapper — Lutjanus argentimaculatus [0302 89] (Rathu Gal Malu)",
        "searchText": "Mangrove Red Snapper Mangrove Red Snapper Lutjanus argentimaculatus 0302 89 Others Rathu Gal Malu"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus bitaeniatus",
        "commonName": "Lutjanus bitaeniatus",
        "sinhalaName": "",
        "label": "Lutjanus bitaeniatus [0302 89]",
        "searchText": "Lutjanus bitaeniatus Lutjanus bitaeniatus Lutjanus bitaeniatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus bohar",
        "commonName": "Lutjanus bohar",
        "sinhalaName": "",
        "label": "Lutjanus bohar [0302 89]",
        "searchText": "Lutjanus bohar Lutjanus bohar Lutjanus bohar 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus campechanus",
        "commonName": "Red Snapper",
        "sinhalaName": "Rathu Gal Malu",
        "label": "Red Snapper — Lutjanus campechanus [0302 89] (Rathu Gal Malu)",
        "searchText": "Red Snapper Red Snapper Lutjanus campechanus 0302 89 Others Rathu Gal Malu"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus ehrenbergii",
        "commonName": "Lutjanus ehrenbergii",
        "sinhalaName": "",
        "label": "Lutjanus ehrenbergii [0302 89]",
        "searchText": "Lutjanus ehrenbergii Lutjanus ehrenbergii Lutjanus ehrenbergii 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus fulviflamma",
        "commonName": "Lutjanus fulviflamma",
        "sinhalaName": "",
        "label": "Lutjanus fulviflamma [0302 89]",
        "searchText": "Lutjanus fulviflamma Lutjanus fulviflamma Lutjanus fulviflamma 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus fulvus",
        "commonName": "Lutjanus fulvus",
        "sinhalaName": "",
        "label": "Lutjanus fulvus [0302 89]",
        "searchText": "Lutjanus fulvus Lutjanus fulvus Lutjanus fulvus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus gibbus",
        "commonName": "Lutjanus gibbus",
        "sinhalaName": "",
        "label": "Lutjanus gibbus [0302 89]",
        "searchText": "Lutjanus gibbus Lutjanus gibbus Lutjanus gibbus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus guilcheri",
        "commonName": "Lutjanus guilcheri",
        "sinhalaName": "",
        "label": "Lutjanus guilcheri [0302 89]",
        "searchText": "Lutjanus guilcheri Lutjanus guilcheri Lutjanus guilcheri 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus johnii",
        "commonName": "Lutjanus johnii",
        "sinhalaName": "",
        "label": "Lutjanus johnii [0302 89]",
        "searchText": "Lutjanus johnii Lutjanus johnii Lutjanus johnii 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus lunulatus",
        "commonName": "Lutjanus lunulatus",
        "sinhalaName": "",
        "label": "Lutjanus lunulatus [0302 89]",
        "searchText": "Lutjanus lunulatus Lutjanus lunulatus Lutjanus lunulatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus lutjanus",
        "commonName": "Lutjanus lutjanus",
        "sinhalaName": "",
        "label": "Lutjanus lutjanus [0302 89]",
        "searchText": "Lutjanus lutjanus Lutjanus lutjanus Lutjanus lutjanus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus madras",
        "commonName": "Lutjanus madras",
        "sinhalaName": "",
        "label": "Lutjanus madras [0302 89]",
        "searchText": "Lutjanus madras Lutjanus madras Lutjanus madras 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus malabaricus",
        "commonName": "Malabar Blood Snapper",
        "sinhalaName": "Rathu Gal Malu",
        "label": "Malabar Blood Snapper — Lutjanus malabaricus [0302 89] (Rathu Gal Malu)",
        "searchText": "Malabar Blood Snapper Malabar Blood Snapper Lutjanus malabaricus 0302 89 Others Rathu Gal Malu"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus rivulatus",
        "commonName": "Lutjanus rivulatus",
        "sinhalaName": "",
        "label": "Lutjanus rivulatus [0302 89]",
        "searchText": "Lutjanus rivulatus Lutjanus rivulatus Lutjanus rivulatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus sanguineus",
        "commonName": "Lutjanus sanguineus",
        "sinhalaName": "",
        "label": "Lutjanus sanguineus [0302 89]",
        "searchText": "Lutjanus sanguineus Lutjanus sanguineus Lutjanus sanguineus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus sebae",
        "commonName": "Lutjanus sebae",
        "sinhalaName": "",
        "label": "Lutjanus sebae [0302 89]",
        "searchText": "Lutjanus sebae Lutjanus sebae Lutjanus sebae 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus sp.",
        "commonName": "Lutjanus sp.",
        "sinhalaName": "",
        "label": "Lutjanus sp. [0302 89]",
        "searchText": "Lutjanus sp. Lutjanus sp. Lutjanus sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus synagris",
        "commonName": "Lutjanus synagris",
        "sinhalaName": "",
        "label": "Lutjanus synagris [0302 89]",
        "searchText": "Lutjanus synagris Lutjanus synagris Lutjanus synagris 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Lutjanus vitta",
        "commonName": "Lutjanus vitta",
        "sinhalaName": "",
        "label": "Lutjanus vitta [0302 89]",
        "searchText": "Lutjanus vitta Lutjanus vitta Lutjanus vitta 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Makaira indica",
        "commonName": "Makaira indica",
        "sinhalaName": "",
        "label": "Makaira indica [0302 89]",
        "searchText": "Makaira indica Makaira indica Makaira indica 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Mene maculata",
        "commonName": "Mene maculata",
        "sinhalaName": "",
        "label": "Mene maculata [0302 89]",
        "searchText": "Mene maculata Mene maculata Mene maculata 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Myripristis murdjan",
        "commonName": "Myripristis murdjan",
        "sinhalaName": "",
        "label": "Myripristis murdjan [0302 89]",
        "searchText": "Myripristis murdjan Myripristis murdjan Myripristis murdjan 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Mugil cephalus",
        "commonName": "Flathead Grey Mullet",
        "sinhalaName": "Godeya",
        "label": "Flathead Grey Mullet — Mugil cephalus [0302 89] (Godeya)",
        "searchText": "Flathead Grey Mullet Flathead Grey Mullet Mugil cephalus 0302 89 Others Godeya"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Mullus",
        "commonName": "Mullus",
        "sinhalaName": "",
        "label": "Mullus [0302 89]",
        "searchText": "Mullus Mullus Mullus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Mullus barbatus",
        "commonName": "Mullus barbatus",
        "sinhalaName": "",
        "label": "Mullus barbatus [0302 89]",
        "searchText": "Mullus barbatus Mullus barbatus Mullus barbatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Mullus surmuletus",
        "commonName": "Mullus surmuletus",
        "sinhalaName": "",
        "label": "Mullus surmuletus [0302 89]",
        "searchText": "Mullus surmuletus Mullus surmuletus Mullus surmuletus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Mycteroperca bonaci",
        "commonName": "Mycteroperca bonaci",
        "sinhalaName": "",
        "label": "Mycteroperca bonaci [0302 89]",
        "searchText": "Mycteroperca bonaci Mycteroperca bonaci Mycteroperca bonaci 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Myripristis pralinia",
        "commonName": "Myripristis pralinia",
        "sinhalaName": "",
        "label": "Myripristis pralinia [0302 89]",
        "searchText": "Myripristis pralinia Myripristis pralinia Myripristis pralinia 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Nemipterus japonicus",
        "commonName": "Nemipterus japonicus",
        "sinhalaName": "",
        "label": "Nemipterus japonicus [0302 89]",
        "searchText": "Nemipterus japonicus Nemipterus japonicus Nemipterus japonicus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Nemipterus",
        "commonName": "Nemipterus",
        "sinhalaName": "",
        "label": "Nemipterus [0302 89]",
        "searchText": "Nemipterus Nemipterus Nemipterus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Nemipterus bipunctatus",
        "commonName": "Nemipterus bipunctatus",
        "sinhalaName": "",
        "label": "Nemipterus bipunctatus [0302 89]",
        "searchText": "Nemipterus bipunctatus Nemipterus bipunctatus Nemipterus bipunctatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Nemipterus furcosus",
        "commonName": "Nemipterus furcosus",
        "sinhalaName": "",
        "label": "Nemipterus furcosus [0302 89]",
        "searchText": "Nemipterus furcosus Nemipterus furcosus Nemipterus furcosus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Nemipterus virgatus",
        "commonName": "Nemipterus virgatus",
        "sinhalaName": "",
        "label": "Nemipterus virgatus [0302 89]",
        "searchText": "Nemipterus virgatus Nemipterus virgatus Nemipterus virgatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Ocyurus chrysurus",
        "commonName": "Ocyurus chrysurus",
        "sinhalaName": "",
        "label": "Ocyurus chrysurus [0302 89]",
        "searchText": "Ocyurus chrysurus Ocyurus chrysurus Ocyurus chrysurus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Oligoplites saurus",
        "commonName": "Oligoplites saurus",
        "sinhalaName": "",
        "label": "Oligoplites saurus [0302 89]",
        "searchText": "Oligoplites saurus Oligoplites saurus Oligoplites saurus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Otolithes cuvieri",
        "commonName": "Otolithes cuvieri",
        "sinhalaName": "",
        "label": "Otolithes cuvieri [0302 89]",
        "searchText": "Otolithes cuvieri Otolithes cuvieri Otolithes cuvieri 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Otolithes ruber",
        "commonName": "Otolithes ruber",
        "sinhalaName": "",
        "label": "Otolithes ruber [0302 89]",
        "searchText": "Otolithes ruber Otolithes ruber Otolithes ruber 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Pampus argenteus",
        "commonName": "Pampus argenteus",
        "sinhalaName": "",
        "label": "Pampus argenteus [0302 89]",
        "searchText": "Pampus argenteus Pampus argenteus Pampus argenteus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Pampus chinensis",
        "commonName": "Pampus chinensis",
        "sinhalaName": "",
        "label": "Pampus chinensis [0302 89]",
        "searchText": "Pampus chinensis Pampus chinensis Pampus chinensis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Parascolopsis eriomma",
        "commonName": "Parascolopsis eriomma",
        "sinhalaName": "",
        "label": "Parascolopsis eriomma [0302 89]",
        "searchText": "Parascolopsis eriomma Parascolopsis eriomma Parascolopsis eriomma 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Parastromateus niger",
        "commonName": "Black Pomfret",
        "sinhalaName": "Vawalaya",
        "label": "Black Pomfret — Parastromateus niger [0302 89] (Vawalaya)",
        "searchText": "Black Pomfret Black Pomfret Parastromateus niger 0302 89 Others Vawalaya"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Parexocoetus",
        "commonName": "Parexocoetus",
        "sinhalaName": "",
        "label": "Parexocoetus [0302 89]",
        "searchText": "Parexocoetus Parexocoetus Parexocoetus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Parexocoetus brachypterus",
        "commonName": "Parexocoetus brachypterus",
        "sinhalaName": "",
        "label": "Parexocoetus brachypterus [0302 89]",
        "searchText": "Parexocoetus brachypterus Parexocoetus brachypterus Parexocoetus brachypterus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Parupeneus cyclostomus",
        "commonName": "Parupeneus cyclostomus",
        "sinhalaName": "",
        "label": "Parupeneus cyclostomus [0302 89]",
        "searchText": "Parupeneus cyclostomus Parupeneus cyclostomus Parupeneus cyclostomus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Parupeneus indicus",
        "commonName": "Parupeneus indicus",
        "sinhalaName": "",
        "label": "Parupeneus indicus [0302 89]",
        "searchText": "Parupeneus indicus Parupeneus indicus Parupeneus indicus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Pimelodus arius",
        "commonName": "Pimelodus arius",
        "sinhalaName": "",
        "label": "Pimelodus arius [0302 89]",
        "searchText": "Pimelodus arius Pimelodus arius Pimelodus arius 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Pinjalo pinjalo",
        "commonName": "Pinjalo pinjalo",
        "sinhalaName": "",
        "label": "Pinjalo pinjalo [0302 89]",
        "searchText": "Pinjalo pinjalo Pinjalo pinjalo Pinjalo pinjalo 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Plagiogeneion rubiginosum",
        "commonName": "Plagiogeneion rubiginosum",
        "sinhalaName": "",
        "label": "Plagiogeneion rubiginosum [0302 89]",
        "searchText": "Plagiogeneion rubiginosum Plagiogeneion rubiginosum Plagiogeneion rubiginosum 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Platycephalus indicus",
        "commonName": "Platycephalus indicus",
        "sinhalaName": "",
        "label": "Platycephalus indicus [0302 89]",
        "searchText": "Platycephalus indicus Platycephalus indicus Platycephalus indicus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Plectorhinchus ceylonensis",
        "commonName": "Ceylon Sweetlips",
        "sinhalaName": "Boraluwa",
        "label": "Ceylon Sweetlips — Plectorhinchus ceylonensis [0302 89] (Boraluwa)",
        "searchText": "Ceylon Sweetlips Ceylon Sweetlips Plectorhinchus ceylonensis 0302 89 Others Boraluwa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Plectropomus laevis",
        "commonName": "Plectropomus laevis",
        "sinhalaName": "",
        "label": "Plectropomus laevis [0302 89]",
        "searchText": "Plectropomus laevis Plectropomus laevis Plectropomus laevis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Plectropomus leopardus",
        "commonName": "Plectropomus leopardus",
        "sinhalaName": "",
        "label": "Plectropomus leopardus [0302 89]",
        "searchText": "Plectropomus leopardus Plectropomus leopardus Plectropomus leopardus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Priacanthus hamrur",
        "commonName": "Priacanthus hamrur",
        "sinhalaName": "",
        "label": "Priacanthus hamrur [0302 89]",
        "searchText": "Priacanthus hamrur Priacanthus hamrur Priacanthus hamrur 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Pristipomoides typus",
        "commonName": "Pristipomoides typus",
        "sinhalaName": "",
        "label": "Pristipomoides typus [0302 89]",
        "searchText": "Pristipomoides typus Pristipomoides typus Pristipomoides typus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Pristipomoides filamentosus",
        "commonName": "Pristipomoides filamentosus",
        "sinhalaName": "",
        "label": "Pristipomoides filamentosus [0302 89]",
        "searchText": "Pristipomoides filamentosus Pristipomoides filamentosus Pristipomoides filamentosus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Protonibea diacanthus",
        "commonName": "Protonibea diacanthus",
        "sinhalaName": "",
        "label": "Protonibea diacanthus [0302 89]",
        "searchText": "Protonibea diacanthus Protonibea diacanthus Protonibea diacanthus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Rachycentron canadum",
        "commonName": "Rachycentron canadum",
        "sinhalaName": "",
        "label": "Rachycentron canadum [0302 89]",
        "searchText": "Rachycentron canadum Rachycentron canadum Rachycentron canadum 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Rastrelliger kanagurta",
        "commonName": "Indian Mackerel",
        "sinhalaName": "Kumbalawa",
        "label": "Indian Mackerel — Rastrelliger kanagurta [0302 89] (Kumbalawa)",
        "searchText": "Indian Mackerel Indian Mackerel Rastrelliger kanagurta 0302 89 Others Kumbalawa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scarus",
        "commonName": "Parrotfish",
        "sinhalaName": "Girawa",
        "label": "Parrotfish — Scarus [0302 89] (Girawa)",
        "searchText": "Parrotfish Parrotfish Scarus 0302 89 Others Girawa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scarus ghobban",
        "commonName": "Blue-barred Parrotfish",
        "sinhalaName": "Girawa",
        "label": "Blue-barred Parrotfish — Scarus ghobban [0302 89] (Girawa)",
        "searchText": "Blue-barred Parrotfish Blue-barred Parrotfish Scarus ghobban 0302 89 Others Girawa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scarus rubroviolaceus",
        "commonName": "Scarus rubroviolaceus",
        "sinhalaName": "",
        "label": "Scarus rubroviolaceus [0302 89]",
        "searchText": "Scarus rubroviolaceus Scarus rubroviolaceus Scarus rubroviolaceus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scarus russelii",
        "commonName": "Scarus russelii",
        "sinhalaName": "",
        "label": "Scarus russelii [0302 89]",
        "searchText": "Scarus russelii Scarus russelii Scarus russelii 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scarus sp.",
        "commonName": "Scarus sp.",
        "sinhalaName": "",
        "label": "Scarus sp. [0302 89]",
        "searchText": "Scarus sp. Scarus sp. Scarus sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scarus xanthopleura",
        "commonName": "Scarus xanthopleura",
        "sinhalaName": "",
        "label": "Scarus xanthopleura [0302 89]",
        "searchText": "Scarus xanthopleura Scarus xanthopleura Scarus xanthopleura 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Selaroides leptolepis",
        "commonName": "Selaroides leptolepis",
        "sinhalaName": "",
        "label": "Selaroides leptolepis [0302 89]",
        "searchText": "Selaroides leptolepis Selaroides leptolepis Selaroides leptolepis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scomberomorus commerson",
        "commonName": "Seerfish / Narrow-barred Spanish Mackerel",
        "sinhalaName": "Thora",
        "label": "Seerfish / Narrow-barred Spanish Mackerel — Scomberomorus commerson [0302 89] (Thora)",
        "searchText": "Seerfish / Narrow-barred Spanish Mackerel Seerfish / Narrow-barred Spanish Mackerel Scomberomorus commerson 0302 89 Others Thora"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scomberomorus cavalla",
        "commonName": "Scomberomorus cavalla",
        "sinhalaName": "",
        "label": "Scomberomorus cavalla [0302 89]",
        "searchText": "Scomberomorus cavalla Scomberomorus cavalla Scomberomorus cavalla 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Scomberomorus sp.",
        "commonName": "Scomberomorus sp.",
        "sinhalaName": "",
        "label": "Scomberomorus sp. [0302 89]",
        "searchText": "Scomberomorus sp. Scomberomorus sp. Scomberomorus sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Selar crumenophthalmus",
        "commonName": "Selar crumenophthalmus",
        "sinhalaName": "",
        "label": "Selar crumenophthalmus [0302 89]",
        "searchText": "Selar crumenophthalmus Selar crumenophthalmus Selar crumenophthalmus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Seriola rivoliana",
        "commonName": "Seriola rivoliana",
        "sinhalaName": "",
        "label": "Seriola rivoliana [0302 89]",
        "searchText": "Seriola rivoliana Seriola rivoliana Seriola rivoliana 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Seriphus politus",
        "commonName": "Seriphus politus",
        "sinhalaName": "",
        "label": "Seriphus politus [0302 89]",
        "searchText": "Seriphus politus Seriphus politus Seriphus politus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Siganus canaliculatus",
        "commonName": "Siganus canaliculatus",
        "sinhalaName": "",
        "label": "Siganus canaliculatus [0302 89]",
        "searchText": "Siganus canaliculatus Siganus canaliculatus Siganus canaliculatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Siganus guttatus",
        "commonName": "Siganus guttatus",
        "sinhalaName": "",
        "label": "Siganus guttatus [0302 89]",
        "searchText": "Siganus guttatus Siganus guttatus Siganus guttatus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Siganus insomnis",
        "commonName": "Siganus insomnis",
        "sinhalaName": "",
        "label": "Siganus insomnis [0302 89]",
        "searchText": "Siganus insomnis Siganus insomnis Siganus insomnis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Siganus javus",
        "commonName": "Siganus javus",
        "sinhalaName": "",
        "label": "Siganus javus [0302 89]",
        "searchText": "Siganus javus Siganus javus Siganus javus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Sillago sihama",
        "commonName": "Sillago sihama",
        "sinhalaName": "",
        "label": "Sillago sihama [0302 89]",
        "searchText": "Sillago sihama Sillago sihama Sillago sihama 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Silurus glanis",
        "commonName": "Silurus glanis",
        "sinhalaName": "",
        "label": "Silurus glanis [0302 89]",
        "searchText": "Silurus glanis Silurus glanis Silurus glanis 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Solea elongata",
        "commonName": "Solea elongata",
        "sinhalaName": "",
        "label": "Solea elongata [0302 89]",
        "searchText": "Solea elongata Solea elongata Solea elongata 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Sphyraena",
        "commonName": "Barracuda",
        "sinhalaName": "Jeelawa",
        "label": "Barracuda — Sphyraena [0302 89] (Jeelawa)",
        "searchText": "Barracuda Barracuda Sphyraena 0302 89 Others Jeelawa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Sphyraena barracuda",
        "commonName": "Great Barracuda",
        "sinhalaName": "Jeelawa",
        "label": "Great Barracuda — Sphyraena barracuda [0302 89] (Jeelawa)",
        "searchText": "Great Barracuda Great Barracuda Sphyraena barracuda 0302 89 Others Jeelawa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Sphyraena flavicauda",
        "commonName": "Sphyraena flavicauda",
        "sinhalaName": "",
        "label": "Sphyraena flavicauda [0302 89]",
        "searchText": "Sphyraena flavicauda Sphyraena flavicauda Sphyraena flavicauda 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Sphyraena jello",
        "commonName": "Pickhandle Barracuda",
        "sinhalaName": "Jeelawa",
        "label": "Pickhandle Barracuda — Sphyraena jello [0302 89] (Jeelawa)",
        "searchText": "Pickhandle Barracuda Pickhandle Barracuda Sphyraena jello 0302 89 Others Jeelawa"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Sphyraena obtusata",
        "commonName": "Sphyraena obtusata",
        "sinhalaName": "",
        "label": "Sphyraena obtusata [0302 89]",
        "searchText": "Sphyraena obtusata Sphyraena obtusata Sphyraena obtusata 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Sphyraena sp.",
        "commonName": "Sphyraena sp.",
        "sinhalaName": "",
        "label": "Sphyraena sp. [0302 89]",
        "searchText": "Sphyraena sp. Sphyraena sp. Sphyraena sp. 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Stolephorus indicus",
        "commonName": "Stolephorus indicus",
        "sinhalaName": "",
        "label": "Stolephorus indicus [0302 89]",
        "searchText": "Stolephorus indicus Stolephorus indicus Stolephorus indicus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Strongylura leiura",
        "commonName": "Strongylura leiura",
        "sinhalaName": "",
        "label": "Strongylura leiura [0302 89]",
        "searchText": "Strongylura leiura Strongylura leiura Strongylura leiura 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Tenualosa ilisha",
        "commonName": "Tenualosa ilisha",
        "sinhalaName": "",
        "label": "Tenualosa ilisha [0302 89]",
        "searchText": "Tenualosa ilisha Tenualosa ilisha Tenualosa ilisha 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Terapon jarbua",
        "commonName": "Terapon jarbua",
        "sinhalaName": "",
        "label": "Terapon jarbua [0302 89]",
        "searchText": "Terapon jarbua Terapon jarbua Terapon jarbua 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Trachinotus blochii",
        "commonName": "Trachinotus blochii",
        "sinhalaName": "",
        "label": "Trachinotus blochii [0302 89]",
        "searchText": "Trachinotus blochii Trachinotus blochii Trachinotus blochii 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Trachurus trachurus",
        "commonName": "Trachurus trachurus",
        "sinhalaName": "",
        "label": "Trachurus trachurus [0302 89]",
        "searchText": "Trachurus trachurus Trachurus trachurus Trachurus trachurus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Variola louti",
        "commonName": "Variola louti",
        "sinhalaName": "",
        "label": "Variola louti [0302 89]",
        "searchText": "Variola louti Variola louti Variola louti 0302 89 Others"
    },
    {
        "hsCode": "0302 65",
        "category": "Sharks",
        "scientificName": "Carcharhinus amblyrhynchos",
        "commonName": "Grey reef shark",
        "sinhalaName": "",
        "label": "Grey reef shark — Carcharhinus amblyrhynchos [0302 65]",
        "searchText": "Grey reef shark Grey reef shark Carcharhinus amblyrhynchos 0302 65 Sharks"
    },
    {
        "hsCode": "0302 23",
        "category": "Sole",
        "scientificName": "Solea spp.",
        "commonName": "Sole",
        "sinhalaName": "",
        "label": "Sole — Solea spp. [0302 23]",
        "searchText": "Sole Sole Solea spp. 0302 23 Sole"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Acanthopagrus",
        "commonName": "Seabream",
        "sinhalaName": "",
        "label": "Seabream — Acanthopagrus [0302 89]",
        "searchText": "Seabream Seabream Acanthopagrus 0302 89 Others"
    },
    {
        "hsCode": "0302 89",
        "category": "Others",
        "scientificName": "Caranx",
        "commonName": "Trevally",
        "sinhalaName": "",
        "label": "Trevally — Caranx [0302 89]",
        "searchText": "Trevally Trevally Caranx 0302 89 Others"
    },
    {
        "hsCode": "0304 45",
        "category": "Fish Fillets",
        "scientificName": "Xiphias gladius",
        "commonName": "Sword Fish (Fillet)",
        "sinhalaName": "Kappara",
        "label": "Sword Fish (Fillet) — Xiphias gladius [0304 45] (Kappara)",
        "searchText": "Sword Fish (Fillet) Sword Fish Xiphias gladius 0304 45 Fish Fillets Kappara Fillet"
    },
    {
        "hsCode": "0304 48",
        "category": "Fish Fillets",
        "scientificName": "Raja mamillidens",
        "commonName": "Prickly skate (Fillet)",
        "sinhalaName": "",
        "label": "Prickly skate (Fillet) — Raja mamillidens [0304 48]",
        "searchText": "Prickly skate (Fillet) Prickly skate Raja mamillidens 0304 48 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 48",
        "category": "Fish Fillets",
        "scientificName": "Pastinachus sephen",
        "commonName": "Cowtail stingray (Fillet)",
        "sinhalaName": "",
        "label": "Cowtail stingray (Fillet) — Pastinachus sephen [0304 48]",
        "searchText": "Cowtail stingray (Fillet) Cowtail stingray Pastinachus sephen 0304 48 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Thunnus albacares",
        "commonName": "Yellowfin Tuna (Fillet)",
        "sinhalaName": "Kelawalla",
        "label": "Yellowfin Tuna (Fillet) — Thunnus albacares [0304 49] (Kelawalla)",
        "searchText": "Yellowfin Tuna (Fillet) Yellowfin Tuna Thunnus albacares 0304 49 Fish Fillets Kelawalla Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Ablennes hians",
        "commonName": "Flat needlefish (Fillet)",
        "sinhalaName": "",
        "label": "Flat needlefish (Fillet) — Ablennes hians [0304 49]",
        "searchText": "Flat needlefish (Fillet) Flat needlefish Ablennes hians 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Acanthocybium solandri",
        "commonName": "Wahoo (Fillet)",
        "sinhalaName": "Sawara",
        "label": "Wahoo (Fillet) — Acanthocybium solandri [0304 49] (Sawara)",
        "searchText": "Wahoo (Fillet) Wahoo Acanthocybium solandri 0304 49 Fish Fillets Sawara Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Acanthopagrus",
        "commonName": "Seabream (Fillet)",
        "sinhalaName": "",
        "label": "Seabream (Fillet) — Acanthopagrus [0304 49]",
        "searchText": "Seabream (Fillet) Seabream Acanthopagrus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Acanthopagrus butcheri",
        "commonName": "Black bream (Fillet)",
        "sinhalaName": "",
        "label": "Black bream (Fillet) — Acanthopagrus butcheri [0304 49]",
        "searchText": "Black bream (Fillet) Black bream Acanthopagrus butcheri 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Acanthopagrus latus",
        "commonName": "Yellowfin seabream (Fillet)",
        "sinhalaName": "",
        "label": "Yellowfin seabream (Fillet) — Acanthopagrus latus [0304 49]",
        "searchText": "Yellowfin seabream (Fillet) Yellowfin seabream Acanthopagrus latus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Acanthurus mata",
        "commonName": "Surgeonfish (Fillet)",
        "sinhalaName": "",
        "label": "Surgeonfish (Fillet) — Acanthurus mata [0304 49]",
        "searchText": "Surgeonfish (Fillet) Surgeonfish Acanthurus mata 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Acanthurus chirurgus",
        "commonName": "Surgeonfish (Fillet)",
        "sinhalaName": "",
        "label": "Surgeonfish (Fillet) — Acanthurus chirurgus [0304 49]",
        "searchText": "Surgeonfish (Fillet) Surgeonfish Acanthurus chirurgus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Aluterus monoceros",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Aluterus monoceros [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Aluterus monoceros 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Amblygaster sirm",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Amblygaster sirm [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Amblygaster sirm 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Aprion virescens",
        "commonName": "Green Jobfish (Fillet)",
        "sinhalaName": "Rathu Gal Malu",
        "label": "Green Jobfish (Fillet) — Aprion virescens [0304 49] (Rathu Gal Malu)",
        "searchText": "Green Jobfish (Fillet) Green Jobfish Aprion virescens 0304 49 Fish Fillets Rathu Gal Malu Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Arius maculatus",
        "commonName": "Sea catfish (Fillet)",
        "sinhalaName": "",
        "label": "Sea catfish (Fillet) — Arius maculatus [0304 49]",
        "searchText": "Sea catfish (Fillet) Sea catfish Arius maculatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Atule mate",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Atule mate [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Atule mate 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Brachirus orientalis",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Brachirus orientalis [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Brachirus orientalis 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Caesio xanthonota",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Caesio xanthonota [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Caesio xanthonota 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Carangoides fulvoguttatus",
        "commonName": "Yellowspotted trevally (Fillet)",
        "sinhalaName": "",
        "label": "Yellowspotted trevally (Fillet) — Carangoides fulvoguttatus [0304 49]",
        "searchText": "Yellowspotted trevally (Fillet) Yellowspotted trevally Carangoides fulvoguttatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Caranx heberi",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Caranx heberi [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Caranx heberi 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Caranx hippos",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Caranx hippos [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Caranx hippos 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Caranx ignobilis",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Caranx ignobilis [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Caranx ignobilis 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Chanos chanos",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Chanos chanos [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Chanos chanos 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Cheilopogon nigricans",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Cheilopogon nigricans [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Cheilopogon nigricans 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Chirocentrus dorab",
        "commonName": "Dorab Wolf-Herring (Fillet)",
        "sinhalaName": "Katuwalla",
        "label": "Dorab Wolf-Herring (Fillet) — Chirocentrus dorab [0304 49] (Katuwalla)",
        "searchText": "Dorab Wolf-Herring (Fillet) Dorab Wolf-Herring Chirocentrus dorab 0304 49 Fish Fillets Katuwalla Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Cociella crocodila",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Cociella crocodila [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Cociella crocodila 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Coryphaena hippurus",
        "commonName": "Mahi-Mahi (Fillet)",
        "sinhalaName": "Wannawa",
        "label": "Mahi-Mahi (Fillet) — Coryphaena hippurus [0304 49] (Wannawa)",
        "searchText": "Mahi-Mahi (Fillet) Mahi-Mahi Coryphaena hippurus 0304 49 Fish Fillets Wannawa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Decapterus macarellus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Decapterus macarellus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Decapterus macarellus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Decapterus russelli",
        "commonName": "Scads (Fillet)",
        "sinhalaName": "Linna",
        "label": "Scads (Fillet) — Decapterus russelli [0304 49] (Linna)",
        "searchText": "Scads (Fillet) Scads Decapterus russelli 0304 49 Fish Fillets Linna Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Drepane punctata",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Drepane punctata [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Drepane punctata 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Elagatis bipinnulata",
        "commonName": "Rainbow Runner (Fillet)",
        "sinhalaName": "Liyanaya",
        "label": "Rainbow Runner (Fillet) — Elagatis bipinnulata [0304 49] (Liyanaya)",
        "searchText": "Rainbow Runner (Fillet) Rainbow Runner Elagatis bipinnulata 0304 49 Fish Fillets Liyanaya Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Eleutheronema tetradactylum",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Eleutheronema tetradactylum [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Eleutheronema tetradactylum 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Epinephelus malabaricus",
        "commonName": "Malabar Grouper (Fillet)",
        "sinhalaName": "Kossa",
        "label": "Malabar Grouper (Fillet) — Epinephelus malabaricus [0304 49] (Kossa)",
        "searchText": "Malabar Grouper (Fillet) Malabar Grouper Epinephelus malabaricus 0304 49 Fish Fillets Kossa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Epinephelus undulosus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Epinephelus undulosus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Epinephelus undulosus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Epinephelus chlorostigma",
        "commonName": "Brownspotted Grouper (Fillet)",
        "sinhalaName": "Kossa",
        "label": "Brownspotted Grouper (Fillet) — Epinephelus chlorostigma [0304 49] (Kossa)",
        "searchText": "Brownspotted Grouper (Fillet) Brownspotted Grouper Epinephelus chlorostigma 0304 49 Fish Fillets Kossa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Epinephelus coioides",
        "commonName": "Orange-spotted Grouper (Fillet)",
        "sinhalaName": "Kossa",
        "label": "Orange-spotted Grouper (Fillet) — Epinephelus coioides [0304 49] (Kossa)",
        "searchText": "Orange-spotted Grouper (Fillet) Orange-spotted Grouper Epinephelus coioides 0304 49 Fish Fillets Kossa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Epinephelus guttatus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Epinephelus guttatus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Epinephelus guttatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Epinephelus morio",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Epinephelus morio [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Epinephelus morio 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Epinephelus tauvina",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Epinephelus tauvina [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Epinephelus tauvina 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Etroplus suratensis",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Etroplus suratensis [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Etroplus suratensis 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Euthynnus affinis",
        "commonName": "Kawakawa (Fillet)",
        "sinhalaName": "",
        "label": "Kawakawa (Fillet) — Euthynnus affinis [0304 49]",
        "searchText": "Kawakawa (Fillet) Kawakawa Euthynnus affinis 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Genyonemus lineatus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Genyonemus lineatus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Genyonemus lineatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Gerres oyena",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Gerres oyena [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Gerres oyena 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Gymnocranius aurolineatus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Gymnocranius aurolineatus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Gymnocranius aurolineatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Gymnocranius griseus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Gymnocranius griseus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Gymnocranius griseus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Hemiramphus archipelagicus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Hemiramphus archipelagicus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Hemiramphus archipelagicus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Ilisha megaloptera",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Ilisha megaloptera [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Ilisha megaloptera 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Istiompax indica",
        "commonName": "Black marlin (Fillet)",
        "sinhalaName": "",
        "label": "Black marlin (Fillet) — Istiompax indica [0304 49]",
        "searchText": "Black marlin (Fillet) Black marlin Istiompax indica 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Istiophorus platypterus",
        "commonName": "Indo-Pacific sailfish (Fillet)",
        "sinhalaName": "Thalapath",
        "label": "Indo-Pacific sailfish (Fillet) — Istiophorus platypterus [0304 49] (Thalapath)",
        "searchText": "Indo-Pacific sailfish (Fillet) Indo-Pacific sailfish Istiophorus platypterus 0304 49 Fish Fillets Thalapath Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Katsuwonus pelamis",
        "commonName": "Skipjack Tuna (Fillet)",
        "sinhalaName": "Balaya",
        "label": "Skipjack Tuna (Fillet) — Katsuwonus pelamis [0304 49] (Balaya)",
        "searchText": "Skipjack Tuna (Fillet) Skipjack Tuna Katsuwonus pelamis 0304 49 Fish Fillets Balaya Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lactarius lactarius",
        "commonName": "False trevally (Fillet)",
        "sinhalaName": "Paraw",
        "label": "False trevally (Fillet) — Lactarius lactarius [0304 49] (Paraw)",
        "searchText": "False trevally (Fillet) False trevally Lactarius lactarius 0304 49 Fish Fillets Paraw Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lampris guttatus",
        "commonName": "Opah (Fillet)",
        "sinhalaName": "",
        "label": "Opah (Fillet) — Lampris guttatus [0304 49]",
        "searchText": "Opah (Fillet) Opah Lampris guttatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lates calcarifer",
        "commonName": "Barramundi (Fillet)",
        "sinhalaName": "",
        "label": "Barramundi (Fillet) — Lates calcarifer [0304 49]",
        "searchText": "Barramundi (Fillet) Barramundi Lates calcarifer 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Leiognathus equula",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Leiognathus equula [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Leiognathus equula 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Leiostomus xanthurus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Leiostomus xanthurus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Leiostomus xanthurus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lepidocybium flavobrunneum",
        "commonName": "Escolar (Fillet)",
        "sinhalaName": "",
        "label": "Escolar (Fillet) — Lepidocybium flavobrunneum [0304 49]",
        "searchText": "Escolar (Fillet) Escolar Lepidocybium flavobrunneum 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lepturacanthus savala",
        "commonName": "Ribbonfish / Hairtail (Fillet)",
        "sinhalaName": "Savalaya",
        "label": "Ribbonfish / Hairtail (Fillet) — Lepturacanthus savala [0304 49] (Savalaya)",
        "searchText": "Ribbonfish / Hairtail (Fillet) Ribbonfish / Hairtail Lepturacanthus savala 0304 49 Fish Fillets Savalaya Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lethrinus",
        "commonName": "Emperor Fish (Fillet)",
        "sinhalaName": "Meevetiya",
        "label": "Emperor Fish (Fillet) — Lethrinus [0304 49] (Meevetiya)",
        "searchText": "Emperor Fish (Fillet) Emperor Fish Lethrinus 0304 49 Fish Fillets Meevetiya Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lethrinus nebulosus",
        "commonName": "Spangled emperor (Fillet)",
        "sinhalaName": "Meevetiya",
        "label": "Spangled emperor (Fillet) — Lethrinus nebulosus [0304 49] (Meevetiya)",
        "searchText": "Spangled emperor (Fillet) Spangled emperor Lethrinus nebulosus 0304 49 Fish Fillets Meevetiya Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus",
        "commonName": "Red Snapper (Fillet)",
        "sinhalaName": "Rathu Gal Malu",
        "label": "Red Snapper (Fillet) — Lutjanus [0304 49] (Rathu Gal Malu)",
        "searchText": "Red Snapper (Fillet) Red Snapper Lutjanus 0304 49 Fish Fillets Rathu Gal Malu Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus argentimaculatus",
        "commonName": "Mangrove red snapper (Fillet)",
        "sinhalaName": "Rathu Gal Malu",
        "label": "Mangrove red snapper (Fillet) — Lutjanus argentimaculatus [0304 49] (Rathu Gal Malu)",
        "searchText": "Mangrove red snapper (Fillet) Mangrove red snapper Lutjanus argentimaculatus 0304 49 Fish Fillets Rathu Gal Malu Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus bitaeniatus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Lutjanus bitaeniatus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Lutjanus bitaeniatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus ehrenbergii",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Lutjanus ehrenbergii [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Lutjanus ehrenbergii 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus guilcheri",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Lutjanus guilcheri [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Lutjanus guilcheri 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus johnii",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Lutjanus johnii [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Lutjanus johnii 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus lutjanus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Lutjanus lutjanus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Lutjanus lutjanus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus madras",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Lutjanus madras [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Lutjanus madras 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus malabaricus",
        "commonName": "Malabar blood snapper (Fillet)",
        "sinhalaName": "Rathu Gal Malu",
        "label": "Malabar blood snapper (Fillet) — Lutjanus malabaricus [0304 49] (Rathu Gal Malu)",
        "searchText": "Malabar blood snapper (Fillet) Malabar blood snapper Lutjanus malabaricus 0304 49 Fish Fillets Rathu Gal Malu Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus rivulatus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Lutjanus rivulatus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Lutjanus rivulatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus sebae",
        "commonName": "Emperor red snapper (Fillet)",
        "sinhalaName": "",
        "label": "Emperor red snapper (Fillet) — Lutjanus sebae [0304 49]",
        "searchText": "Emperor red snapper (Fillet) Emperor red snapper Lutjanus sebae 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus synagris",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Lutjanus synagris [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Lutjanus synagris 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Lutjanus sanguineus",
        "commonName": "Humphead snapper (Fillet)",
        "sinhalaName": "",
        "label": "Humphead snapper (Fillet) — Lutjanus sanguineus [0304 49]",
        "searchText": "Humphead snapper (Fillet) Humphead snapper Lutjanus sanguineus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Makaira indica",
        "commonName": "Black marlin (Fillet)",
        "sinhalaName": "",
        "label": "Black marlin (Fillet) — Makaira indica [0304 49]",
        "searchText": "Black marlin (Fillet) Black marlin Makaira indica 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Makaira mazara",
        "commonName": "Indo-Pacific blue marlin (Fillet)",
        "sinhalaName": "",
        "label": "Indo-Pacific blue marlin (Fillet) — Makaira mazara [0304 49]",
        "searchText": "Indo-Pacific blue marlin (Fillet) Indo-Pacific blue marlin Makaira mazara 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Mugil cephalus",
        "commonName": "Flathead grey mullet (Fillet)",
        "sinhalaName": "Godeya",
        "label": "Flathead grey mullet (Fillet) — Mugil cephalus [0304 49] (Godeya)",
        "searchText": "Flathead grey mullet (Fillet) Flathead grey mullet Mugil cephalus 0304 49 Fish Fillets Godeya Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Mullus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Mullus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Mullus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Mullus surmuletus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Mullus surmuletus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Mullus surmuletus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Myripristis pralinia",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Myripristis pralinia [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Myripristis pralinia 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Nemipterus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Nemipterus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Nemipterus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Nemipterus japonicus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Nemipterus japonicus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Nemipterus japonicus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Otolithes ruber",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Otolithes ruber [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Otolithes ruber 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Pagrus caeruleostictus",
        "commonName": "Bluespotted seabream (Fillet)",
        "sinhalaName": "",
        "label": "Bluespotted seabream (Fillet) — Pagrus caeruleostictus [0304 49]",
        "searchText": "Bluespotted seabream (Fillet) Bluespotted seabream Pagrus caeruleostictus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Pampus argenteus",
        "commonName": "Silver pomfret (Fillet)",
        "sinhalaName": "",
        "label": "Silver pomfret (Fillet) — Pampus argenteus [0304 49]",
        "searchText": "Silver pomfret (Fillet) Silver pomfret Pampus argenteus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Pampus chinensis",
        "commonName": "Chinese silver pomfret (Fillet)",
        "sinhalaName": "",
        "label": "Chinese silver pomfret (Fillet) — Pampus chinensis [0304 49]",
        "searchText": "Chinese silver pomfret (Fillet) Chinese silver pomfret Pampus chinensis 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Parascolopsis eriomma",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Parascolopsis eriomma [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Parascolopsis eriomma 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Parastromateus niger",
        "commonName": "Black pomfret (Fillet)",
        "sinhalaName": "Vawalaya",
        "label": "Black pomfret (Fillet) — Parastromateus niger [0304 49] (Vawalaya)",
        "searchText": "Black pomfret (Fillet) Black pomfret Parastromateus niger 0304 49 Fish Fillets Vawalaya Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Parupeneus indicus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Parupeneus indicus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Parupeneus indicus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Penaeus indicus",
        "commonName": "Indian prawn (Fillet)",
        "sinhalaName": "",
        "label": "Indian prawn (Fillet) — Penaeus indicus [0304 49]",
        "searchText": "Indian prawn (Fillet) Indian prawn Penaeus indicus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Pinjalo pinjalo",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Pinjalo pinjalo [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Pinjalo pinjalo 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Protonibea diacanthus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Protonibea diacanthus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Protonibea diacanthus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Rachycentron canadum",
        "commonName": "Cobia (Fillet)",
        "sinhalaName": "",
        "label": "Cobia (Fillet) — Rachycentron canadum [0304 49]",
        "searchText": "Cobia (Fillet) Cobia Rachycentron canadum 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Rastrelliger kanagurta",
        "commonName": "Indian mackerel (Fillet)",
        "sinhalaName": "Kumbalawa",
        "label": "Indian mackerel (Fillet) — Rastrelliger kanagurta [0304 49] (Kumbalawa)",
        "searchText": "Indian mackerel (Fillet) Indian mackerel Rastrelliger kanagurta 0304 49 Fish Fillets Kumbalawa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Rhizoprionodon acutus",
        "commonName": "Milk shark (Fillet)",
        "sinhalaName": "",
        "label": "Milk shark (Fillet) — Rhizoprionodon acutus [0304 49]",
        "searchText": "Milk shark (Fillet) Milk shark Rhizoprionodon acutus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Scarus",
        "commonName": "Parrotfish (Fillet)",
        "sinhalaName": "Girawa",
        "label": "Parrotfish (Fillet) — Scarus [0304 49] (Girawa)",
        "searchText": "Parrotfish (Fillet) Parrotfish Scarus 0304 49 Fish Fillets Girawa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Scarus ghobban",
        "commonName": "Blue-barred Parrotfish (Fillet)",
        "sinhalaName": "Girawa",
        "label": "Blue-barred Parrotfish (Fillet) — Scarus ghobban [0304 49] (Girawa)",
        "searchText": "Blue-barred Parrotfish (Fillet) Blue-barred Parrotfish Scarus ghobban 0304 49 Fish Fillets Girawa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Scarus rubroviolaceus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Scarus rubroviolaceus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Scarus rubroviolaceus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Scarus russelii",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Scarus russelii [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Scarus russelii 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Scomberomorus commerson",
        "commonName": "Narrow-barred Spanish mackerel (Fillet)",
        "sinhalaName": "Thora",
        "label": "Narrow-barred Spanish mackerel (Fillet) — Scomberomorus commerson [0304 49] (Thora)",
        "searchText": "Narrow-barred Spanish mackerel (Fillet) Narrow-barred Spanish mackerel Scomberomorus commerson 0304 49 Fish Fillets Thora Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Scomberomorus cavalla",
        "commonName": "King mackerel (Fillet)",
        "sinhalaName": "",
        "label": "King mackerel (Fillet) — Scomberomorus cavalla [0304 49]",
        "searchText": "King mackerel (Fillet) King mackerel Scomberomorus cavalla 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Scomberomorus guttatus",
        "commonName": "Indo-Pacific king mackerel (Fillet)",
        "sinhalaName": "Anjilawa",
        "label": "Indo-Pacific king mackerel (Fillet) — Scomberomorus guttatus [0304 49] (Anjilawa)",
        "searchText": "Indo-Pacific king mackerel (Fillet) Indo-Pacific king mackerel Scomberomorus guttatus 0304 49 Fish Fillets Anjilawa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Selaroides leptolepis",
        "commonName": "Yellowstripe scad (Fillet)",
        "sinhalaName": "",
        "label": "Yellowstripe scad (Fillet) — Selaroides leptolepis [0304 49]",
        "searchText": "Yellowstripe scad (Fillet) Yellowstripe scad Selaroides leptolepis 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Siganus guttatus",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Siganus guttatus [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Siganus guttatus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Sillago sihama",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Sillago sihama [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Sillago sihama 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Sphyraena",
        "commonName": "Barracuda (Fillet)",
        "sinhalaName": "Jeelawa",
        "label": "Barracuda (Fillet) — Sphyraena [0304 49] (Jeelawa)",
        "searchText": "Barracuda (Fillet) Barracuda Sphyraena 0304 49 Fish Fillets Jeelawa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Sphyraena barracuda",
        "commonName": "Great barracuda (Fillet)",
        "sinhalaName": "Jeelawa",
        "label": "Great barracuda (Fillet) — Sphyraena barracuda [0304 49] (Jeelawa)",
        "searchText": "Great barracuda (Fillet) Great barracuda Sphyraena barracuda 0304 49 Fish Fillets Jeelawa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Sphyraena jello",
        "commonName": "Pickhandle barracuda (Fillet)",
        "sinhalaName": "Jeelawa",
        "label": "Pickhandle barracuda (Fillet) — Sphyraena jello [0304 49] (Jeelawa)",
        "searchText": "Pickhandle barracuda (Fillet) Pickhandle barracuda Sphyraena jello 0304 49 Fish Fillets Jeelawa Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Stolephorus indicus",
        "commonName": "Indian anchovy (Fillet)",
        "sinhalaName": "",
        "label": "Indian anchovy (Fillet) — Stolephorus indicus [0304 49]",
        "searchText": "Indian anchovy (Fillet) Indian anchovy Stolephorus indicus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Tenualosa ilisha",
        "commonName": "Hilsa shad (Fillet)",
        "sinhalaName": "",
        "label": "Hilsa shad (Fillet) — Tenualosa ilisha [0304 49]",
        "searchText": "Hilsa shad (Fillet) Hilsa shad Tenualosa ilisha 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Terapon jarbua",
        "commonName": "Fish Fillets",
        "sinhalaName": "",
        "label": "Fish Fillets — Terapon jarbua [0304 49]",
        "searchText": "Fish Fillets Fish Fillets Terapon jarbua 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Tetrapturus audax",
        "commonName": "Striped marlin (Fillet)",
        "sinhalaName": "",
        "label": "Striped marlin (Fillet) — Tetrapturus audax [0304 49]",
        "searchText": "Striped marlin (Fillet) Striped marlin Tetrapturus audax 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Thunnus obesus",
        "commonName": "Bigeye Tuna (Fillet)",
        "sinhalaName": "Asgedi Kelawalla",
        "label": "Bigeye Tuna (Fillet) — Thunnus obesus [0304 49] (Asgedi Kelawalla)",
        "searchText": "Bigeye Tuna (Fillet) Bigeye Tuna Thunnus obesus 0304 49 Fish Fillets Asgedi Kelawalla Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Trachinotus blochii",
        "commonName": "Snubnose pompano (Fillet)",
        "sinhalaName": "",
        "label": "Snubnose pompano (Fillet) — Trachinotus blochii [0304 49]",
        "searchText": "Snubnose pompano (Fillet) Snubnose pompano Trachinotus blochii 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Trachurus trachurus",
        "commonName": "Atlantic horse mackerel (Fillet)",
        "sinhalaName": "",
        "label": "Atlantic horse mackerel (Fillet) — Trachurus trachurus [0304 49]",
        "searchText": "Atlantic horse mackerel (Fillet) Atlantic horse mackerel Trachurus trachurus 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 49",
        "category": "Fish Fillets",
        "scientificName": "Variola louti",
        "commonName": "Yellow-edged lyretail (Fillet)",
        "sinhalaName": "",
        "label": "Yellow-edged lyretail (Fillet) — Variola louti [0304 49]",
        "searchText": "Yellow-edged lyretail (Fillet) Yellow-edged lyretail Variola louti 0304 49 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 51",
        "category": "Fish Fillets",
        "scientificName": "Channa striata",
        "commonName": "Snakehead murrel (Fillet)",
        "sinhalaName": "",
        "label": "Snakehead murrel (Fillet) — Channa striata [0304 51]",
        "searchText": "Snakehead murrel (Fillet) Snakehead murrel Channa striata 0304 51 Fish Fillets Fillet"
    },
    {
        "hsCode": "0304 89",
        "category": "Fish Fillets",
        "scientificName": "Dasyatis zugei",
        "commonName": "Pale-edged stingray (Fillet)",
        "sinhalaName": "",
        "label": "Pale-edged stingray (Fillet) — Dasyatis zugei [0304 89]",
        "searchText": "Pale-edged stingray (Fillet) Pale-edged stingray Dasyatis zugei 0304 89 Fish Fillets Fillet"
    },
    {
        "hsCode": "0306 17",
        "category": "Crustaceans",
        "scientificName": "Litopenaeus vannamei",
        "commonName": "Whiteleg shrimp",
        "sinhalaName": "",
        "label": "Whiteleg shrimp — Litopenaeus vannamei [0306 17]",
        "searchText": "Whiteleg shrimp Whiteleg shrimp Litopenaeus vannamei 0306 17 Crustaceans"
    },
    {
        "hsCode": "0306 17",
        "category": "Crustaceans",
        "scientificName": "Macrobrachium rosenbergii",
        "commonName": "Giant freshwater prawn",
        "sinhalaName": "",
        "label": "Giant freshwater prawn — Macrobrachium rosenbergii [0306 17]",
        "searchText": "Giant freshwater prawn Giant freshwater prawn Macrobrachium rosenbergii 0306 17 Crustaceans"
    },
    {
        "hsCode": "0306 17",
        "category": "Crustaceans",
        "scientificName": "Penaeus semisulcatus",
        "commonName": "Green tiger prawn",
        "sinhalaName": "",
        "label": "Green tiger prawn — Penaeus semisulcatus [0306 17]",
        "searchText": "Green tiger prawn Green tiger prawn Penaeus semisulcatus 0306 17 Crustaceans"
    },
    {
        "hsCode": "0306 17",
        "category": "Crustaceans",
        "scientificName": "Penaeus monodon",
        "commonName": "Giant Tiger prawn",
        "sinhalaName": "",
        "label": "Giant Tiger prawn — Penaeus monodon [0306 17]",
        "searchText": "Giant Tiger prawn Giant Tiger prawn Penaeus monodon 0306 17 Crustaceans"
    },
    {
        "hsCode": "0306 17 90",
        "category": "Crustaceans",
        "scientificName": "Penaeus semisulcatus",
        "commonName": "Green tiger prawn",
        "sinhalaName": "",
        "label": "Green tiger prawn — Penaeus semisulcatus [0306 17 90]",
        "searchText": "Green tiger prawn Green tiger prawn Penaeus semisulcatus 0306 17 90 Crustaceans"
    },
    {
        "hsCode": "0306 17 90",
        "category": "Crustaceans",
        "scientificName": "Penaeus indicus",
        "commonName": "Indian prawn",
        "sinhalaName": "",
        "label": "Indian prawn — Penaeus indicus [0306 17 90]",
        "searchText": "Indian prawn Indian prawn Penaeus indicus 0306 17 90 Crustaceans"
    },
    {
        "hsCode": "0306 31",
        "category": "Lobsters",
        "scientificName": "Panulirus penicillatus",
        "commonName": "Spiny lobster",
        "sinhalaName": "",
        "label": "Spiny lobster — Panulirus penicillatus [0306 31]",
        "searchText": "Spiny lobster Spiny lobster Panulirus penicillatus 0306 31 Lobsters"
    },
    {
        "hsCode": "0306 31",
        "category": "Lobsters",
        "scientificName": "Panulirus homarus",
        "commonName": "Scalloped spiny lobster",
        "sinhalaName": "",
        "label": "Scalloped spiny lobster — Panulirus homarus [0306 31]",
        "searchText": "Scalloped spiny lobster Scalloped spiny lobster Panulirus homarus 0306 31 Lobsters"
    },
    {
        "hsCode": "0306 31",
        "category": "Lobsters",
        "scientificName": "Panulirus versicolor",
        "commonName": "Painted spiny lobster",
        "sinhalaName": "",
        "label": "Painted spiny lobster — Panulirus versicolor [0306 31]",
        "searchText": "Painted spiny lobster Painted spiny lobster Panulirus versicolor 0306 31 Lobsters"
    },
    {
        "hsCode": "0306 31",
        "category": "Lobsters",
        "scientificName": "Panulirus ornatus",
        "commonName": "Ornate spiny lobster",
        "sinhalaName": "",
        "label": "Ornate spiny lobster — Panulirus ornatus [0306 31]",
        "searchText": "Ornate spiny lobster Ornate spiny lobster Panulirus ornatus 0306 31 Lobsters"
    },
    {
        "hsCode": "0306 31",
        "category": "Lobsters",
        "scientificName": "Panulirus longipes",
        "commonName": "Longlegged spiny lobster",
        "sinhalaName": "",
        "label": "Longlegged spiny lobster — Panulirus longipes [0306 31]",
        "searchText": "Longlegged spiny lobster Longlegged spiny lobster Panulirus longipes 0306 31 Lobsters"
    },
    {
        "hsCode": "0306 31",
        "category": "Lobsters",
        "scientificName": "Thenus orientalis",
        "commonName": "Flathead lobster",
        "sinhalaName": "",
        "label": "Flathead lobster — Thenus orientalis [0306 31]",
        "searchText": "Flathead lobster Flathead lobster Thenus orientalis 0306 31 Lobsters"
    },
    {
        "hsCode": "0306 33",
        "category": "Crabs",
        "scientificName": "Portunus pelagicus",
        "commonName": "Blue swimming crab",
        "sinhalaName": "",
        "label": "Blue swimming crab — Portunus pelagicus [0306 33]",
        "searchText": "Blue swimming crab Blue swimming crab Portunus pelagicus 0306 33 Crabs"
    },
    {
        "hsCode": "0306 33",
        "category": "Crabs",
        "scientificName": "Scylla serrata",
        "commonName": "Mud crab",
        "sinhalaName": "",
        "label": "Mud crab — Scylla serrata [0306 33]",
        "searchText": "Mud crab Mud crab Scylla serrata 0306 33 Crabs"
    },
    {
        "hsCode": "0306 33",
        "category": "Crabs",
        "scientificName": "Portunus sanguinolentus",
        "commonName": "Three-spot swimming crab",
        "sinhalaName": "",
        "label": "Three-spot swimming crab — Portunus sanguinolentus [0306 33]",
        "searchText": "Three-spot swimming crab Three-spot swimming crab Portunus sanguinolentus 0306 33 Crabs"
    },
    {
        "hsCode": "0306 36",
        "category": "Shrimps & Prawns",
        "scientificName": "Macrobrachium rosenbergii",
        "commonName": "Giant freshwater prawn",
        "sinhalaName": "",
        "label": "Giant freshwater prawn — Macrobrachium rosenbergii [0306 36]",
        "searchText": "Giant freshwater prawn Giant freshwater prawn Macrobrachium rosenbergii 0306 36 Shrimps & Prawns"
    },
    {
        "hsCode": "0306 36",
        "category": "Shrimps & Prawns",
        "scientificName": "Penaeus indicus",
        "commonName": "Indian prawn",
        "sinhalaName": "",
        "label": "Indian prawn — Penaeus indicus [0306 36]",
        "searchText": "Indian prawn Indian prawn Penaeus indicus 0306 36 Shrimps & Prawns"
    },
    {
        "hsCode": "0306 36",
        "category": "Shrimps & Prawns",
        "scientificName": "Penaeus monodon",
        "commonName": "Giant Tiger prawn",
        "sinhalaName": "",
        "label": "Giant Tiger prawn — Penaeus monodon [0306 36]",
        "searchText": "Giant Tiger prawn Giant Tiger prawn Penaeus monodon 0306 36 Shrimps & Prawns"
    },
    {
        "hsCode": "0306 36",
        "category": "Shrimps & Prawns",
        "scientificName": "Penaeus semisulcatus",
        "commonName": "Green tiger prawn",
        "sinhalaName": "",
        "label": "Green tiger prawn — Penaeus semisulcatus [0306 36]",
        "searchText": "Green tiger prawn Green tiger prawn Penaeus semisulcatus 0306 36 Shrimps & Prawns"
    },
    {
        "hsCode": "0306 36",
        "category": "Crabs",
        "scientificName": "Portunus sanguinolentus",
        "commonName": "Three-spot swimming crab",
        "sinhalaName": "",
        "label": "Three-spot swimming crab — Portunus sanguinolentus [0306 36]",
        "searchText": "Three-spot swimming crab Three-spot swimming crab Portunus sanguinolentus 0306 36 Crabs"
    },
    {
        "hsCode": "0306 36",
        "category": "Squid",
        "scientificName": "Sepioteuthis lessoniana",
        "commonName": "Bigfin reef squid",
        "sinhalaName": "",
        "label": "Bigfin reef squid — Sepioteuthis lessoniana [0306 36]",
        "searchText": "Bigfin reef squid Bigfin reef squid Sepioteuthis lessoniana 0306 36 Squid"
    },
    {
        "hsCode": "0306 39",
        "category": "Lobsters",
        "scientificName": "Thenus indicus",
        "commonName": "Slipper lobster",
        "sinhalaName": "",
        "label": "Slipper lobster — Thenus indicus [0306 39]",
        "searchText": "Slipper lobster Slipper lobster Thenus indicus 0306 39 Lobsters"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Loligo duvauceli",
        "commonName": "Indian squid",
        "sinhalaName": "",
        "label": "Indian squid — Loligo duvauceli [0307 42]",
        "searchText": "Indian squid Indian squid Loligo duvauceli 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Loligo forbesii",
        "commonName": "Veined squid",
        "sinhalaName": "",
        "label": "Veined squid — Loligo forbesii [0307 42]",
        "searchText": "Veined squid Veined squid Loligo forbesii 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Loligo singhalensis",
        "commonName": "Long barrel squid",
        "sinhalaName": "",
        "label": "Long barrel squid — Loligo singhalensis [0307 42]",
        "searchText": "Long barrel squid Long barrel squid Loligo singhalensis 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Sepia aculeata",
        "commonName": "Needle cuttlefish",
        "sinhalaName": "",
        "label": "Needle cuttlefish — Sepia aculeata [0307 42]",
        "searchText": "Needle cuttlefish Needle cuttlefish Sepia aculeata 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Sepia latimanus",
        "commonName": "Broadclub cuttlefish",
        "sinhalaName": "",
        "label": "Broadclub cuttlefish — Sepia latimanus [0307 42]",
        "searchText": "Broadclub cuttlefish Broadclub cuttlefish Sepia latimanus 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Sepia officinalis",
        "commonName": "Common cuttlefish",
        "sinhalaName": "",
        "label": "Common cuttlefish — Sepia officinalis [0307 42]",
        "searchText": "Common cuttlefish Common cuttlefish Sepia officinalis 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Sepia pharaonis",
        "commonName": "Pharaoh cuttlefish",
        "sinhalaName": "",
        "label": "Pharaoh cuttlefish — Sepia pharaonis [0307 42]",
        "searchText": "Pharaoh cuttlefish Pharaoh cuttlefish Sepia pharaonis 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Sepia prashadi",
        "commonName": "Hooded cuttlefish",
        "sinhalaName": "",
        "label": "Hooded cuttlefish — Sepia prashadi [0307 42]",
        "searchText": "Hooded cuttlefish Hooded cuttlefish Sepia prashadi 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Sepioteuthis lessoniana",
        "commonName": "Bigfin reef squid",
        "sinhalaName": "",
        "label": "Bigfin reef squid — Sepioteuthis lessoniana [0307 42]",
        "searchText": "Bigfin reef squid Bigfin reef squid Sepioteuthis lessoniana 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Uroteuthis duvauceli",
        "commonName": "Indian squid",
        "sinhalaName": "",
        "label": "Indian squid — Uroteuthis duvauceli [0307 42]",
        "searchText": "Indian squid Indian squid Uroteuthis duvauceli 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Uroteuthis sibogae",
        "commonName": "Siboga squid",
        "sinhalaName": "",
        "label": "Siboga squid — Uroteuthis sibogae [0307 42]",
        "searchText": "Siboga squid Siboga squid Uroteuthis sibogae 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 42",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Uroteuthis singhalensis",
        "commonName": "Long barrel squid",
        "sinhalaName": "",
        "label": "Long barrel squid — Uroteuthis singhalensis [0307 42]",
        "searchText": "Long barrel squid Long barrel squid Uroteuthis singhalensis 0307 42 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 49",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Uroteuthis duvaucelii",
        "commonName": "Indian squid",
        "sinhalaName": "",
        "label": "Indian squid — Uroteuthis duvaucelii [0307 49]",
        "searchText": "Indian squid Indian squid Uroteuthis duvaucelii 0307 49 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 49",
        "category": "Molluscs / Squid & Cuttlefish",
        "scientificName": "Sepia pharaonis",
        "commonName": "Pharaoh cuttlefish",
        "sinhalaName": "",
        "label": "Pharaoh cuttlefish — Sepia pharaonis [0307 49]",
        "searchText": "Pharaoh cuttlefish Pharaoh cuttlefish Sepia pharaonis 0307 49 Molluscs / Squid & Cuttlefish"
    },
    {
        "hsCode": "0307 51",
        "category": "Octopus",
        "scientificName": "Octopus vulgaris",
        "commonName": "Common octopus",
        "sinhalaName": "",
        "label": "Common octopus — Octopus vulgaris [0307 51]",
        "searchText": "Common octopus Common octopus Octopus vulgaris 0307 51 Octopus"
    },
    {
        "hsCode": "0302 43",
        "category": "Sardines",
        "scientificName": "Sardinella spp.",
        "commonName": "Sardines (Salaya)",
        "sinhalaName": "",
        "label": "Sardines (Salaya) — Sardinella spp. [0302 43]",
        "searchText": "Sardines (Salaya) Sardines (Salaya) Sardinella spp. 0302 43 Sardines"
    }
];

export function formatFishAttachmentName(item: FishSpeciesItem): string {
    const common = (item.commonName || '').trim().toUpperCase();
    const sci = (item.scientificName || '').trim();
    if (common && sci && common.toLowerCase() !== sci.toLowerCase()) {
        return `${common} (${sci})`;
    }
    return common || sci;
}
