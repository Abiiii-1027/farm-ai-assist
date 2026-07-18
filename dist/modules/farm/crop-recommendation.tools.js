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
import { CropRecommendationInputSchema, CropRecommendationOutputSchema } from '../../schemas/crop.schema.js';
export class CropRecommendationTools {
    async recommend(input, ctx) {
        ctx.logger.info("Crop Recommendation", input);
        return CropRecommendationOutputSchema.parse({
            recommendations: [
                "Spray fungicide",
                "Improve field drainage",
                "Monitor crop weekly",
                "Avoid excess nitrogen fertilizer"
            ]
        });
    }
}
__decorate([
    Tool({
        name: "crop-recommendation",
        description: "Recommend crop management practices.",
        inputSchema: CropRecommendationInputSchema
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CropRecommendationTools.prototype, "recommend", null);
//# sourceMappingURL=crop-recommendation.tools.js.map