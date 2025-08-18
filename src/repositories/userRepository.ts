





export interface SignInResponse {
    accessToken: string;
    username: string;
    id: number;
}
const BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}`;

export const signInAPI = async (username: string, password: string): Promise<SignInResponse> => {
    const response = await fetch( ` ${BASE_URL}/sign-in`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Sign-in failed");
    }
    return data as SignInResponse;
  };
  