const shorten = (text, limit = NAME_LIMIT) => {
  const t = String(text ?? "");
  return t.length > limit ? `${t.slice(0, limit).trimEnd()}...` : t;
};

export default shorten;
