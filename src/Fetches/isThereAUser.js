export async function checkIfUser() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const response = await fetch(`${baseUrl}/api/isThereAUser`);

  if (response.status === 200) {
    return true;
  } else {
    return false;
  }
}
