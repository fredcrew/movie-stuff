import { cookies } from "next/headers";

export async function checkIfUser() {
  const cookieStore = cookies();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}/api/isThereAUser`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieStore.toString(),
    },
  });

  return response.status === 200;
}
