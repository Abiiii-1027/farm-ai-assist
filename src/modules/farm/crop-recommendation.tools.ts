import { ToolDecorator as Tool, ExecutionContext } from '@nitrostack/core';
import {
  CropRecommendationInputSchema,
  CropRecommendationOutputSchema
} from '../../schemas/crop.schema.js';

export class CropRecommendationTools{

 @Tool({
    name:"crop-recommendation",
    description:"Recommend crop management practices.",
    inputSchema:CropRecommendationInputSchema
 })

 async recommend(input:any,ctx:ExecutionContext){

    ctx.logger.info("Crop Recommendation",input);

    return CropRecommendationOutputSchema.parse({

      recommendations:[
        "Spray fungicide",
        "Improve field drainage",
        "Monitor crop weekly",
        "Avoid excess nitrogen fertilizer"
      ]

    });

 }

}