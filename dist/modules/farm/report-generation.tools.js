var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ToolDecorator as Tool } from '@nitrostack/core';
import { ReportGenerationInputSchema, ReportGenerationOutputSchema } from '../../schemas/report.schema.js';
export class ReportGenerationTools {
    async generate(input, ctx) {
        ctx.logger.info("Generate Report", input);
        return ReportGenerationOutputSchema.parse({
            reportName: "FarmAssist_Report.pdf",
            downloadUrl: "https://example.com/report.pdf"
        });
    }
}
__decorate([
    Tool({
        name: "generate-farming-report",
        description: "Generate downloadable farming report.",
        inputSchema: ReportGenerationInputSchema
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ReportGenerationTools.prototype, "generate", null);
//# sourceMappingURL=report-generation.tools.js.map