export interface ApiUser {
  login: { uuid: string };
  name?: { first?: string; last?: string };
  [key: string]: any;
}

export interface ApiResponse {
  results: ApiUser[];
  info: { [key: string]: any };
}
