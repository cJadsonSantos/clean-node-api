import { SignUpController, HttpStatusCode } from "./signup";

describe("Signup Controller", () => {
  it("Should return 400 if no name is provided", () => {
    const validation = {
      hasErrors: () => new Error("Missing parameter: name"),
    };

    const sut = new SignUpController(validation);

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
});
