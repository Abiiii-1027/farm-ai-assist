/**
 * Mock Disease Database
 *
 * Static disease data keyed by crop and symptom patterns.
 * Used for testing and demonstration purposes.
 */
/**
 * Mock disease database organized by crop
 */
const diseaseDatabase = {
    rice: {
        'brown spot': {
            disease: 'Brown Spot',
            confidence: 0.85,
            possibleCauses: [
                'Fungal infection (Bipolaris oryzae)',
                'Poor soil nutrition',
                'High humidity and warm temperatures',
                'Infected seeds or plant debris'
            ],
            recommendedTreatment: [
                'Apply fungicide containing carbendazim or mancozeb',
                'Spray every 10-14 days during growing season',
                'Remove infected leaves and plant debris',
                'Improve field drainage to reduce humidity'
            ],
            prevention: [
                'Use disease-resistant rice varieties',
                'Practice crop rotation',
                'Maintain proper soil nutrition (especially potassium)',
                'Avoid overhead irrigation',
                'Use certified disease-free seeds'
            ]
        },
        'leaf blast': {
            disease: 'Leaf Blast',
            confidence: 0.88,
            possibleCauses: [
                'Fungal infection (Magnaporthe oryzae)',
                'High humidity and cool nights',
                'Excessive nitrogen fertilizer',
                'Poor air circulation'
            ],
            recommendedTreatment: [
                'Apply triazole fungicides (propiconazole, tebuconazole)',
                'Spray at first sign of symptoms',
                'Repeat every 7-10 days if needed',
                'Improve field ventilation'
            ],
            prevention: [
                'Plant resistant varieties',
                'Balance nitrogen application',
                'Maintain proper plant spacing',
                'Avoid planting in low-lying areas',
                'Monitor weather conditions'
            ]
        },
        'sheath blight': {
            disease: 'Sheath Blight',
            confidence: 0.82,
            possibleCauses: [
                'Fungal infection (Rhizoctonia solani)',
                'High humidity and warm temperatures',
                'Dense plant canopy',
                'Excessive nitrogen'
            ],
            recommendedTreatment: [
                'Apply hexaconazole or azoxystrobin fungicides',
                'Spray from boot stage onwards',
                'Reduce plant density if overcrowded',
                'Improve drainage'
            ],
            prevention: [
                'Use resistant varieties',
                'Maintain proper spacing',
                'Avoid excessive nitrogen',
                'Practice crop rotation',
                'Remove infected crop residue'
            ]
        }
    },
    wheat: {
        'powdery mildew': {
            disease: 'Powdery Mildew',
            confidence: 0.90,
            possibleCauses: [
                'Fungal infection (Blumeria graminis)',
                'Cool, dry weather with high humidity',
                'Dense plant canopy',
                'Excessive nitrogen'
            ],
            recommendedTreatment: [
                'Apply sulfur dust or wettable sulfur spray',
                'Use triazole fungicides (tebuconazole, propiconazole)',
                'Spray every 10-14 days',
                'Improve air circulation'
            ],
            prevention: [
                'Plant resistant varieties',
                'Maintain proper spacing',
                'Avoid excessive nitrogen',
                'Monitor weather conditions',
                'Remove infected plant material'
            ]
        },
        'septoria leaf blotch': {
            disease: 'Septoria Leaf Blotch',
            confidence: 0.84,
            possibleCauses: [
                'Fungal infection (Septoria tritici)',
                'High humidity and rainfall',
                'Infected crop residue',
                'Susceptible varieties'
            ],
            recommendedTreatment: [
                'Apply strobilurin fungicides (azoxystrobin)',
                'Use triazoles (tebuconazole, propiconazole)',
                'Spray at flag leaf emergence',
                'Repeat if weather remains wet'
            ],
            prevention: [
                'Use resistant varieties',
                'Practice crop rotation (2-3 years)',
                'Remove infected residue',
                'Avoid overhead irrigation',
                'Use certified seed'
            ]
        },
        'rust': {
            disease: 'Rust (Stem/Leaf)',
            confidence: 0.87,
            possibleCauses: [
                'Fungal infection (Puccinia species)',
                'Warm, humid weather',
                'Susceptible varieties',
                'Infected volunteer plants'
            ],
            recommendedTreatment: [
                'Apply triazole fungicides immediately',
                'Use strobilurin fungicides for quick action',
                'Spray every 7-10 days if conditions favor disease',
                'Remove infected leaves'
            ],
            prevention: [
                'Plant resistant varieties',
                'Monitor weather and disease forecasts',
                'Remove volunteer wheat plants',
                'Practice crop rotation',
                'Avoid dense planting'
            ]
        }
    },
    corn: {
        'gray leaf spot': {
            disease: 'Gray Leaf Spot',
            confidence: 0.86,
            possibleCauses: [
                'Fungal infection (Cercospora zeae-maydis)',
                'High humidity and warm temperatures',
                'Continuous corn cultivation',
                'Infected crop residue'
            ],
            recommendedTreatment: [
                'Apply strobilurin fungicides (azoxystrobin)',
                'Use triazole fungicides (tebuconazole)',
                'Spray at V6-V8 growth stage',
                'Repeat every 14-21 days'
            ],
            prevention: [
                'Rotate crops (avoid continuous corn)',
                'Use resistant hybrids',
                'Remove infected residue',
                'Improve field drainage',
                'Avoid overhead irrigation'
            ]
        },
        'northern corn leaf blight': {
            disease: 'Northern Corn Leaf Blight',
            confidence: 0.83,
            possibleCauses: [
                'Fungal infection (Exserohilum turcicum)',
                'Cool, wet weather',
                'Susceptible varieties',
                'Infected seed or residue'
            ],
            recommendedTreatment: [
                'Apply triazole fungicides (tebuconazole, propiconazole)',
                'Use strobilurin fungicides',
                'Spray at V8-V10 growth stage',
                'Repeat every 14 days if needed'
            ],
            prevention: [
                'Plant resistant hybrids',
                'Practice crop rotation',
                'Remove infected residue',
                'Use disease-free seed',
                'Avoid overhead irrigation'
            ]
        },
        'common rust': {
            disease: 'Common Rust',
            confidence: 0.81,
            possibleCauses: [
                'Fungal infection (Puccinia sorghi)',
                'Warm, humid weather',
                'Susceptible varieties',
                'Infected volunteer plants'
            ],
            recommendedTreatment: [
                'Apply triazole fungicides',
                'Use strobilurin fungicides for faster action',
                'Spray at first sign of pustules',
                'Repeat every 10-14 days'
            ],
            prevention: [
                'Plant resistant hybrids',
                'Monitor weather conditions',
                'Remove volunteer corn',
                'Practice crop rotation',
                'Avoid dense planting'
            ]
        }
    },
    cotton: {
        'leaf spot': {
            disease: 'Leaf Spot (Alternaria)',
            confidence: 0.79,
            possibleCauses: [
                'Fungal infection (Alternaria species)',
                'High humidity and warm temperatures',
                'Poor air circulation',
                'Infected seeds or residue'
            ],
            recommendedTreatment: [
                'Apply mancozeb or chlorothalonil fungicides',
                'Use copper-based fungicides',
                'Spray every 10-14 days',
                'Improve field ventilation'
            ],
            prevention: [
                'Use disease-free seeds',
                'Practice crop rotation',
                'Remove infected plant material',
                'Maintain proper spacing',
                'Avoid overhead irrigation'
            ]
        },
        'angular leaf spot': {
            disease: 'Angular Leaf Spot',
            confidence: 0.80,
            possibleCauses: [
                'Bacterial infection (Xanthomonas species)',
                'High humidity and warm weather',
                'Infected seeds',
                'Poor sanitation'
            ],
            recommendedTreatment: [
                'Apply copper-based bactericides',
                'Use streptomycin if available',
                'Spray every 7-10 days',
                'Remove severely infected plants'
            ],
            prevention: [
                'Use certified disease-free seeds',
                'Practice crop rotation',
                'Maintain field sanitation',
                'Avoid overhead irrigation',
                'Control weeds'
            ]
        }
    },
    potato: {
        'late blight': {
            disease: 'Late Blight',
            confidence: 0.92,
            possibleCauses: [
                'Fungal infection (Phytophthora infestans)',
                'Cool, wet weather',
                'High humidity',
                'Infected seed potatoes'
            ],
            recommendedTreatment: [
                'Apply mancozeb or chlorothalonil fungicides',
                'Use metalaxyl for systemic protection',
                'Spray every 7-10 days during wet periods',
                'Remove infected plants immediately'
            ],
            prevention: [
                'Use certified disease-free seed potatoes',
                'Practice crop rotation (3-4 years)',
                'Improve field drainage',
                'Avoid overhead irrigation',
                'Monitor weather forecasts'
            ]
        },
        'early blight': {
            disease: 'Early Blight',
            confidence: 0.88,
            possibleCauses: [
                'Fungal infection (Alternaria solani)',
                'Warm, humid weather',
                'Poor air circulation',
                'Infected crop residue'
            ],
            recommendedTreatment: [
                'Apply mancozeb or chlorothalonil',
                'Use copper-based fungicides',
                'Spray every 7-10 days',
                'Remove lower infected leaves'
            ],
            prevention: [
                'Practice crop rotation',
                'Remove infected residue',
                'Maintain proper spacing',
                'Avoid overhead irrigation',
                'Use resistant varieties'
            ]
        }
    },
    tomato: {
        'early blight': {
            disease: 'Early Blight',
            confidence: 0.89,
            possibleCauses: [
                'Fungal infection (Alternaria solani)',
                'Warm, humid weather',
                'Poor air circulation',
                'Infected crop residue'
            ],
            recommendedTreatment: [
                'Apply mancozeb or chlorothalonil fungicides',
                'Use copper-based fungicides',
                'Spray every 7-10 days',
                'Remove infected leaves and stems'
            ],
            prevention: [
                'Practice crop rotation (2-3 years)',
                'Remove infected plant material',
                'Maintain proper spacing',
                'Avoid overhead irrigation',
                'Use disease-resistant varieties'
            ]
        },
        'late blight': {
            disease: 'Late Blight',
            confidence: 0.91,
            possibleCauses: [
                'Fungal infection (Phytophthora infestans)',
                'Cool, wet weather',
                'High humidity',
                'Infected seed or residue'
            ],
            recommendedTreatment: [
                'Apply mancozeb or chlorothalonil',
                'Use metalaxyl for systemic protection',
                'Spray every 7-10 days during wet periods',
                'Remove infected plants'
            ],
            prevention: [
                'Use disease-free seeds',
                'Practice crop rotation',
                'Improve field drainage',
                'Avoid overhead irrigation',
                'Monitor weather conditions'
            ]
        }
    }
};
/**
 * Find disease diagnosis from mock database
 *
 * @param crop - Crop name (case-insensitive)
 * @param symptoms - Symptom description (case-insensitive)
 * @returns Disease diagnosis or null if not found
 */
export function findMockDisease(crop, symptoms) {
    const cropKey = crop.toLowerCase().trim();
    const symptomsLower = symptoms.toLowerCase();
    // Get diseases for this crop
    const cropDiseases = diseaseDatabase[cropKey];
    if (!cropDiseases) {
        return null;
    }
    // Try to match symptoms to a disease
    for (const [symptomKey, diseaseRecord] of Object.entries(cropDiseases)) {
        // Simple keyword matching
        if (symptomsLower.includes(symptomKey)) {
            return diseaseRecord;
        }
    }
    // If no exact match, return the first disease for this crop as fallback
    const firstDisease = Object.values(cropDiseases)[0];
    if (firstDisease) {
        // Reduce confidence for fallback match
        return {
            ...firstDisease,
            confidence: Math.max(0.5, firstDisease.confidence - 0.15)
        };
    }
    return null;
}
/**
 * Get all supported crops
 */
export function getSupportedCrops() {
    return Object.keys(diseaseDatabase).map(crop => crop.charAt(0).toUpperCase() + crop.slice(1));
}
/**
 * Get all diseases for a specific crop
 */
export function getDiseasesForCrop(crop) {
    const cropKey = crop.toLowerCase().trim();
    const cropDiseases = diseaseDatabase[cropKey];
    if (!cropDiseases) {
        return [];
    }
    return Object.keys(cropDiseases).map(disease => disease.charAt(0).toUpperCase() + disease.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
}
//# sourceMappingURL=mockDiseases.js.map