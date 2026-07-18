import { ToolDecorator as Tool, ExecutionContext } from '@nitrostack/core';
import {
  SoilAnalysisInputSchema,
  SoilAnalysisOutputSchema
} from '../../schemas/soil.schema.js';

export class SoilAnalysisTools {

  @Tool({
    name:"soil-analysis",
    description:"Analyze soil nutrients.",
    inputSchema:SoilAnalysisInputSchema
  })

  async soilAnalysis(input:any,ctx:ExecutionContext){

    ctx.logger.info("Soil Analysis",input);

    return SoilAnalysisOutputSchema.parse({
      soilHealth:"Moderate",
      nutrientDeficiencies:[
        "Nitrogen"
      ],
      fertilizerRecommendation:[
        "Apply Urea",
        "Add Organic Compost"
      ]
    });

  }

}