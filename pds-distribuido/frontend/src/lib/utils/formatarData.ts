
export const formatarDataISO = (data: Date | string | null) => {
  if (!data) return "";
  const d = new Date(data);
  return d.toISOString().split("T")[0];
};