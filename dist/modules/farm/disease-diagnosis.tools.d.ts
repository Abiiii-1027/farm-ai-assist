/**
 * Disease Diagnosis Tools
 *
 * MCP Tool for diagnosing crop diseases based on symptoms and optional image metadata.
 */
import { ExecutionContext } from '@nitrostack/core';
export declare class DiseaseDiagnosisTools {
    diagnoseCropDisease(input: any, ctx: ExecutionContext): Promise<{
        disease: string;
        confidence: number;
        possibleCauses: string[];
        recommendedTreatment: string[];
        prevention: string[];
    } | {
        error: string;
        code: string;
        details: {
            message: any;
            issues: any;
            requestedCrop?: undefined;
            supportedCrops?: undefined;
        };
    } | {
        error: string;
        code: string;
        details: {
            requestedCrop: string;
            supportedCrops: string[];
            message: string;
            issues?: undefined;
        };
    } | {
        error: string;
        code: string;
        details: {
            message: any;
            issues?: undefined;
            requestedCrop?: undefined;
            supportedCrops?: undefined;
        };
    }>;
}
//# sourceMappingURL=disease-diagnosis.tools.d.ts.map