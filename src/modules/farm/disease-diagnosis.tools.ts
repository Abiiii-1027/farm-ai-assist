/**
 * Disease Diagnosis Tools
 * 
 * MCP Tool for diagnosing crop diseases based on symptoms and optional image metadata.
 */

import { ToolDecorator as Tool, ExecutionContext, z } from '@nitrostack/core';
import { DiagnoseCropDiseaseInputSchema, DiagnoseCropDiseaseOutputSchema } from '../../schemas/disease.schema.js';
import { findMockDisease, getSupportedCrops } from '../../data/mockDiseases.js';

export class DiseaseDiagnosisTools {
  @Tool({
    name: 'diagnose-crop-disease',
    description: 'Analyze a crop for diseases based on crop name, symptoms, and optional image. Returns disease diagnosis with confidence score, possible causes, recommended treatments, and prevention strategies.',
    inputSchema: DiagnoseCropDiseaseInputSchema,
    examples: {
      request: {
        crop: 'Rice',
        symptoms: 'Brown spots on leaves with yellow halos, starting from lower leaves',
        image: {
          file_name: 'rice_leaf.jpg',
          file_type: 'image/jpeg'
        }
      },
      response: {
        disease: 'Brown Spot',
        confidence: 0.85,
        possibleCauses: [
          'Fungal infection (Bipolaris oryzae)',
          'Poor soil nutrition',
          'High humidity and warm temperatures'
        ],
        recommendedTreatment: [
          'Apply fungicide containing carbendazim or mancozeb',
          'Spray every 10-14 days during growing season'
        ],
        prevention: [
          'Use disease-resistant rice varieties',
          'Practice crop rotation',
          'Maintain proper soil nutrition'
        ]
      }
    }
  })
  async diagnoseCropDisease(input: any, ctx: ExecutionContext) {
    try {
      // Log input received
      ctx.logger.info('Disease diagnosis request received', {
        crop: input.crop,
        symptomsLength: input.symptoms?.length || 0,
        hasImage: !!input.image,
        imageFileName: input.image?.file_name
      });

      // Validate input using Zod schema
      let validatedInput;
      try {
        validatedInput = DiagnoseCropDiseaseInputSchema.parse(input);
      } catch (validationError: any) {
        ctx.logger.error('Input validation failed', {
          error: validationError.message,
          issues: validationError.issues
        });

        return {
          error: 'Invalid input',
          code: 'VALIDATION_ERROR',
          details: {
            message: validationError.message,
            issues: validationError.issues?.map((issue: any) => ({
              path: issue.path.join('.'),
              message: issue.message
            }))
          }
        };
      }

      // Log validated input
      ctx.logger.info('Input validation successful', {
        crop: validatedInput.crop,
        symptomsLength: validatedInput.symptoms.length
      });

      // Query mock disease database
      ctx.logger.info('Querying mock disease database', {
        crop: validatedInput.crop,
        symptoms: validatedInput.symptoms.substring(0, 100) // Log first 100 chars
      });

      const diagnosis = findMockDisease(validatedInput.crop, validatedInput.symptoms);

      if (!diagnosis) {
        // Crop not found in database
        const supportedCrops = getSupportedCrops();
        ctx.logger.warn('Crop not found in disease database', {
          crop: validatedInput.crop,
          supportedCrops
        });

        return {
          error: 'Crop not supported',
          code: 'CROP_NOT_FOUND',
          details: {
            requestedCrop: validatedInput.crop,
            supportedCrops,
            message: `Disease diagnosis is not available for '${validatedInput.crop}'. Supported crops: ${supportedCrops.join(', ')}`
          }
        };
      }

      // Validate output against schema
      let validatedOutput;
      try {
        validatedOutput = DiagnoseCropDiseaseOutputSchema.parse(diagnosis);
      } catch (validationError: any) {
        ctx.logger.error('Output validation failed', {
          error: validationError.message,
          diagnosis
        });

        return {
          error: 'Internal error',
          code: 'OUTPUT_VALIDATION_ERROR',
          details: {
            message: 'Failed to validate diagnosis output'
          }
        };
      }

      // Log successful diagnosis
      ctx.logger.info('Disease diagnosis completed successfully', {
        crop: validatedInput.crop,
        disease: validatedOutput.disease,
        confidence: validatedOutput.confidence,
        treatmentCount: validatedOutput.recommendedTreatment.length,
        preventionCount: validatedOutput.prevention.length
      });

      return validatedOutput;
    } catch (error: any) {
      // Catch unexpected errors
      ctx.logger.error('Unexpected error during disease diagnosis', {
        error: error.message,
        stack: error.stack,
        input: {
          crop: input.crop,
          symptomsLength: input.symptoms?.length || 0
        }
      });

      return {
        error: 'Internal server error',
        code: 'INTERNAL_ERROR',
        details: {
          message: error.message || 'An unexpected error occurred'
        }
      };
    }
  }
}
