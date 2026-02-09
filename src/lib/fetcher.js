export const fetchQuestions = async (amount = 10, type = 'multiple') => {
  const baseURL = import.meta.env.VITE_API_URL;
  try {
    const res = await fetch(`${baseURL}?amount=${amount}&type=${type}`);
    if (!res.ok) throw new Error('Failed to fetch questions');
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching questions:", error);
    return [];
  }
};
