import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";

@ValidatorConstraint({ name: 'check_matching_password', async: false })
export class IsMatchedMethod<T = any>
  implements ValidatorConstraintInterface {
  async validate(confirmValue: T, args: ValidationArguments) {
    return confirmValue === args.constraints[args.constraints[0]];
  }
  defaultMessage(validationArguments?: ValidationArguments): string {
    return 'not matched fields';
  }
}


export function IsMatched<T = any>(constraints: string[], validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            constraints,
            validator: IsMatchedMethod<T>
        })
    }
}