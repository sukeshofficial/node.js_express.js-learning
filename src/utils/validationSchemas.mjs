export const createUservalidationSchema = {
  user_name: {
    notEmpty: {
      errorMessage: "User Name must not be empty",
    },
    isLength: {
      options: { min: 3, max: 30 },
      errorMessage: "User name length should be (3 - 30)",
    },
    isString: {
      errorMessage: "User name must be a string",
    },
  },
  age: {
    notEmpty: {
      errorMessage: "Age must not be empty",
    },
  },
};
