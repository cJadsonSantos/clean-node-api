import {HttpRequest, HttpResponse} from '../protocols/http'

export enum HttpStatusCode {
  BAD_REQUEST = 400,
}
interface Validation {
  validate: (input: unknown) => Error | null;
}

export class SignUpController {
  constructor(private readonly validation: Validation) {}

  handle(httpRequest: HttpRequest): HttpResponse {
    const error = this.validation.validate(httpRequest.body);

    if (error !== null) {
      return {
        statusCode: HttpStatusCode.BAD_REQUEST,
        body: error,
      };
    }

    return {
      statusCode: HttpStatusCode.BAD_REQUEST,
      body: null,
    };
  }
}
