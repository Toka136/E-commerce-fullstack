export const Logout = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}auth/logout`,
    {
      method: "POST",
      credentials: "include",
    }
  );

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message);
  }

  return result;
};