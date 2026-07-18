import { ToolDecorator as Tool, ExecutionContext } from '@nitrostack/core';
import {
 ReportGenerationInputSchema,
 ReportGenerationOutputSchema
} from '../../schemas/report.schema.js';

export class ReportGenerationTools{

 @Tool({
   name:"generate-farming-report",
   description:"Generate downloadable farming report.",
   inputSchema:ReportGenerationInputSchema
 })

 async generate(input:any,ctx:ExecutionContext){

    ctx.logger.info("Generate Report",input);

    return ReportGenerationOutputSchema.parse({

       reportName:"FarmAssist_Report.pdf",
       downloadUrl:"https://example.com/report.pdf"

    });

 }

}