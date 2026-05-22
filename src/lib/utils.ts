/** Friendly display label for a skill ID */
export function skillLabel(skillId: string): string {
  const MAP: Record<string, string> = {
    "skill-print-awareness":           "Print Awareness",
    "skill-letter-recognition":        "Letter Recognition",
    "skill-letter-sound-knowledge":    "Letter Sounds",
    "skill-phonemic-awareness":        "Phonics",
    "skill-rhyming":                   "Rhyming",
    "skill-segmenting":                "Segmenting",
    "skill-blending":                  "Blending",
    "skill-cvc-decoding":              "CVC Words",
    "skill-sight-words":               "Sight Words",
    "skill-vocabulary":                "Vocabulary",
    "skill-sentence-reading":          "Sentences",
    "skill-fluency":                   "Fluency",
    "skill-expression":                "Expression",
    "skill-literal-comprehension":     "Comprehension",
    "skill-inferential-comprehension": "Inferencing",
    "skill-sequencing":                "Sequencing",
    "skill-retelling":                 "Retelling",
    "skill-written-response":          "Writing",
  };
  return MAP[skillId] ?? skillId.replace("skill-", "").replace(/-/g, " ");
}
