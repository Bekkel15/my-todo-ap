export type User = {
  uid: string;
  email: string | null;
  displayName: string | null;
};

export type AuthFormData = {
  email: string;
  password: string;
  confirmPassword: string;
  isRegister: boolean;
};
