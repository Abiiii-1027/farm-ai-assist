import { ToolDecorator as Tool, ExecutionContext } from '@nitrostack/core';
import {
  WeatherAnalysisInputSchema,
  WeatherAnalysisOutputSchema
} from '../../schemas/weather.schema.js';

export class WeatherAnalysisTools {

  @Tool({
    name: 'weather-analysis',
    description: 'Analyze weather conditions affecting crop diseases.',
    inputSchema: WeatherAnalysisInputSchema
  })

  async weatherAnalysis(input:any, ctx:ExecutionContext) {

    ctx.logger.info("Weather Analysis", input);

    return WeatherAnalysisOutputSchema.parse({
      temperature: "30°C",
      humidity: "82%",
      rainfall: "12 mm",
      weatherImpact:
        "High humidity favors fungal disease spread. Reduce overhead irrigation."
    });

  }

}