import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { ZodType } from "zod";



@Injectable()
export class CustomValidationPipe implements PipeTransform {
    constructor(private schema: ZodType) {}
    transform(value: any, metadata: ArgumentMetadata) {
        console.log(value, metadata);
        // value.password = String(value.password);
        // value.confirmPassword = String(value.confirmPassword);
        // if (value.password !== value.confirmPassword) {
        //     throw new BadRequestException('password mismatch confirm password')
        // }
        // console.log(value, metadata);
        const { success, error } = this.schema.safeParse(value);
        if (!success) {
            throw new BadRequestException({
                message : "validation error",
                cause: {
                    issues: error.issues.map((issue) => {
                        return { path: issue.path, message: issue.message }
                    })
                }
            })
        }
        return value;
    }
}