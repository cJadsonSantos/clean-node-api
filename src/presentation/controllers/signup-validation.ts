export const validateSignUp = (input: unknown) => {
  if (typeof input !== "object" || input === null) {
    return new Error("Invalid body");
  }

  if (
    !("name" in input) ||
    typeof input.name !== "string" ||
    input.name.trim().length === 0
  ) {
    return new Error("Missing parameter: name");
  }

  if (
    !("email" in input) ||
    typeof input.email !== "string" ||
    input.email.trim().length === 0
  ) {
    return new Error("Missing parameter: email");
  }

  return null;
};
