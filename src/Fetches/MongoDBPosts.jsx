export async function checkLoginStatus() {
  try {
    const response = await fetch("/api/showAccount", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    if (response.status === 201) {
      return "My Profile";
    }
  } catch (error) {
    console.error("Error:", error);
  }
}
