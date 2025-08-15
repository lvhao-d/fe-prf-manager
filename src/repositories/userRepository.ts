





export interface SignInResponse {
    accessToken: string;
    username: string;
    id: number;
}


export const signInAPI = async (username: string, password: string): Promise<SignInResponse> => {
    const response = await fetch("http://localhost:8081/api/sign-in", {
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
  