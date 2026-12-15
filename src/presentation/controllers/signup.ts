export enum HttpStatusCode {
  BAD_REQUEST = 400,
}

interface HttpRequest {
  body: {
    name?: string;
    email: string;
    password: string;
    passwordConfirmation: string;
  };
}

interface HttpResponse {
  statusCode: HttpStatusCode;
}

interface Validation {
  hasErrors: (input: unknown) => boolean;
}

export class SignUpController {
  constructor(private readonly validation: Validation) {}

  handle(httpRequest: HttpRequest): HttpResponse {
    const hasErrors = this.validation.hasErrors(httpRequest.body);

    if (hasErrors) {
      return {
        statusCode: HttpStatusCode.BAD_REQUEST,
      };
    }

    return {
      statusCode: HttpStatusCode.BAD_REQUEST,
    };
  }
}
