const signupFormValidation = (name, value) => {
  switch (name) {
    case "name":
      if (value.length === 0) return "Name is required.";
      break;

    case "email":
      if (value.length === 0) return "Email is required.";
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(value)) return "Email is invalid.";
      break;

    case "password":
      if (value.length === 0) return "Password is required.";
      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,15}$/;
      if (!passwordRegex.test(value)) {
        return "Password must be 8–15 characters long, include uppercase, lowercase, number, and special character.";
      }
      break;

    default:
      return "";
  }

  return "";
};


const loginValidation = (name, value) => {
  switch (name) {
    case "email":
      if (value.trim().length === 0) return "Email is required.";
      return "";
    case "password":
      if (value.trim().length === 0) return "Password is required.";
      return "";
    default:
      return "";
  }
};

export { loginValidation,signupFormValidation };
