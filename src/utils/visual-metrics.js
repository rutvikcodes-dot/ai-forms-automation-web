export const getMatchPercent = (score) => Math.round((Number(score) || 0) * 100);

export const getMatchTone = (score) => {
  const percent = getMatchPercent(score);

  if (percent >= 80) {
    return {
      label: "Strong",
      bar: "from-emerald-500 to-teal-500",
      text: "text-emerald-700",
    };
  }

  if (percent >= 50) {
    return {
      label: "Review",
      bar: "from-amber-400 to-orange-500",
      text: "text-amber-700",
    };
  }

  return {
    label: "Weak",
    bar: "from-rose-500 to-red-500",
    text: "text-rose-700",
  };
};
