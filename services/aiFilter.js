function analyzePost(text) {
  const lowerText = text.toLowerCase();

  const keywords = {
    food: ["food", "meal", "rice", "hungry"],
    shelter: ["shelter", "camp", "stay", "school"],
    medical: ["medical", "doctor", "hospital", "medicine"]
  };

  for (let type in keywords) {
    for (let word of keywords[type]) {
      if (lowerText.includes(word)) {
        return {
          isHelpful: true,
          type: type
        };
      }
    }
  }

  return {
    isHelpful: false
  };
}

module.exports = analyzePost;
