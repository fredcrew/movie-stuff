export async function checkIfUser() {
  const baseUrl = "http://localhost:3000";
  const response = await fetch(`${baseUrl}/api/isThereAUser`);

  if (response.status === 200) {
    return true;
  } else {
    return false;
  }
}
