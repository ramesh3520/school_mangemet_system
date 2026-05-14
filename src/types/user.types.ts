

export type UserResponse = {
  accessToken: boolean;
  personId: string;
  refreshToken: boolean;
  user: any;
};

export type UserState = {
  user: UserResponse | null;
};