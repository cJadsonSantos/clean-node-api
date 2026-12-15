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
  body: unknown;
}

interface Validation {
  hasErrors: (input: unknown) => Error | null;
}

export class SignUpController {
  constructor(private readonly validation: Validation) {}

  handle(httpRequest: HttpRequest): HttpResponse {
    const error = this.validation.hasErrors(httpRequest.body);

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
