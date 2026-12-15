// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  religion: { n: "Religions", count: 156, min: 5, person: 0, f: ["Founder", "Origin"] },
  denomination: { n: "Branches and denominations", count: 358, min: 15, person: 0, f: ["Religion", "Founded by"] },
  text: { n: "Sacred texts and scriptures", count: 490, min: 10, person: 0, f: ["Religion", "Author", "Language"] },
  order: { n: "Religious orders", count: 195, min: 10, person: 0, f: ["Religion", "Founded by"] },
  pilgrimage: { n: "Pilgrimage sites", count: 34, min: 8, person: 0, f: ["Religion", "Located in"] },
  saint: { n: "Saints", count: 296, min: 30, person: 0, f: ["Feast day", "Patron of", "Religion"] },
  pope: { n: "Popes", count: 269, min: 20, person: 0, f: ["Religion"] },
  theologian: { n: "Theologians and religious thinkers", count: 400, min: 25, person: 1, f: ["Religion", "Notable work", "Influenced by"] },
  philosopher: { n: "Philosophers", count: 1039, min: 40, person: 1, f: ["Movement", "Notable work", "Influenced by"] },
  school: { n: "Philosophical schools, movements and theories", count: 444, min: 5, person: 0, f: ["Founded by", "Influenced by", "Field"] },
  concept: { n: "Philosophical ideas, paradoxes and biases", count: 553, min: 5, person: 0, f: ["Field", "Named after", "Proposed by"] }
};
