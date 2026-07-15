# AquaVocab data attributions

## Vocabulary levels

- **CEFR-J Vocabulary Profile 1.5**, Open Language Profiles / Yukio Tono, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Used for A1–B2 headwords and parts of speech.
- **Words CEFR Dataset**, Maximax67, under MIT; its derived dataset is described by the author as [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Used to enrich coverage, including inferred C1–C2 levels.

## Thai meanings

- **LEXiTRON 2.0**, Language and Semantic Technology Research Team, NECTEC. The NECTEC data catalog publishes the English–Thai lexicon as public data. AquaVocab uses English entries, Thai meanings, part of speech, related words, synonyms, and antonyms where present.

## Notes

The build pipeline normalizes Unicode/whitespace, joins headwords, removes duplicate normalized headwords, validates every generated entry with Zod, and writes separate A1–C2 chunks. AquaVocab-specific examples, lesson text, scenarios, and all six Song Lab demos are original material created for this repository.

This attribution file does not replace the licenses included by upstream projects. Review upstream terms before redistributing a modified dataset outside this application.
