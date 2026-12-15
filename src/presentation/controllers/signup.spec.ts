import { SignUpController, HttpStatusCode } from "./signup";
import { validateSignUp } from "./signup-validation";

describe("Signup Controller", () => {
  it("Should return 400 if no name is provided", () => {
    const sut = new SignUpController({ validate: validateSignUp });

    const httpRequest = {
      body: {
        email: "john.doe@example.com",
        password: "password123",
        passwordConfirmation: "password123",
      },
    };

    const httpResponse = sut.handle(httpRequest);
    expect(httpResponse.statusCode).toBe(HttpStatusCode.BAD_REQUEST);
    expect(httpResponse.body).toEqual(new Error("Missing parameter: name"));
  });

  it("Should return 400 if no email is provided", () => {
    const sut = new SignUpController({ validate: validateSignUp });

    const httpRequest = {
      body: {
        name: "John Doe",
        password: "password123",
        passwordConfirmation: "password123",
      },
    };

    const httpResponse = sut.handle(httpRequest);
    expect(httpResponse.statusCode).toBe(HttpStatusCode.BAD_REQUEST);
    expect(httpResponse.body).toEqual(new Error("Missing parameter: email"));
  });
});
