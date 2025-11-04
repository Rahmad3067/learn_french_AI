# Exercise Laws (App‑wide Standards)

The following rules are mandatory for every practice or exercise we add anywhere in the app (Listening, Reading, Grammar, Vocabulary, etc.). Treat these as product and implementation laws.

## 1) Per‑Question Experience
- **Celebration on correct answer**:
  - Show an immediate positive alert/toast (e.g., “Excellent! 🎉” + a short encouraging line).
  - Visually mark the selection as correct (green background/border).
  - Lock the answered state (prevent changing or submitting again).
- **Incorrect answer feedback**:
  - Show a clear alert (“Incorrect ❌”) with a short explanation.
  - Display the correct answer immediately:
    - Multiple choice: highlight the correct option in green; the chosen wrong option in red.
    - Text input: show the correct answer in a visible block.
  - Lock the answered state.
- **Progress must be obvious**:
  - Show a progress indicator (e.g., “Question X of Y” or a progress bar).
  - Provide Next/Previous navigation when there are multiple questions.

## 2) Completion Screen (Result Page)
- When the last item is finished, show a summary screen with:
  - Total correct / Total questions
  - Percentage score
  - A short, tone‑appropriate message based on percentage (e.g., Perfect 🌟 / Excellent 🎊 / Keep practicing 💪)
  - A single clear navigation action (e.g., Back to Lesson / Continue)
- No question items should be shown on the completion page.

## 3) UI Consistency
- Use the same color semantics across all exercises:
  - Correct = green (#10B981 / #D1FAE5 backgrounds, or equivalents)
  - Incorrect = red (#EF4444 / #FEE2E2)
  - Unanswered/selected = brand purple highlighting (matches app theme)
- Keep screens scroll‑light: use entry cards on the lesson page to open a dedicated practice screen (like Listening and Reading Practice do).
- Every practice screen must:
  - Start with a header/summary (title, brief purpose)
  - Show an always‑visible progress bar at the top
  - Group questions in cards and allow immediate feedback per question

## 4) Listening Practice – Extra Laws
- Text‑to‑speech (TTS) must support sentence‑by‑sentence highlighting.
- Provide a toggle button to start/stop reading.
- If platform callbacks are unreliable, fall back to a time‑based sentence duration estimate.

## 5) Reading Practice – Extra Laws
- Show an English translation under the French reading text (use `reading.translation` if available; otherwise generate a fallback for samples).
- Provide an audio button with TTS and live sentence highlighting (same behavior as Listening laws).
- Default question type is multiple choice with bilingual labels (French first, English below).

## 6) Writing Practice – Extra Laws

### All Writing Practices Must Include:
- ✅ **AI Grammar Checking**: Every text writing task (message, postcard, email, letter) must be validated using grammar checking
- ✅ **Form Validation**: Every form task must be validated using form validation
- ✅ **Feedback Display**: All writing practices must show score, errors, suggestions, and strengths before allowing user to proceed
- ✅ **English Detection**: Critical error if user writes in English instead of French
- ✅ **Format Validation**: All form fields must be validated for correct format (dates, postal codes, phone numbers, etc.)
- ✅ **No Direct Proceeding**: Users must review feedback before clicking "Continue" to next task

See `WRITING_PRACTICE_RULES.md` for detailed validation rules and requirements.

## 7) Data Models
- **Multiple Choice question**:
```ts
{
  fr: string,           // prompt in French
  en?: string,          // prompt in English
  options: Array<{ fr: string }>,
  correctIndex: number
}
```
- **Text Input question (when needed)**:
```ts
{
  fr: string,
  en?: string,
  answer: string,              // canonical lower‑cased answer
  alternatives?: string[]      // optional accepted substrings
}
```
- **Reading**:
```ts
{
  text: string,                // French passage
  translation?: string,        // English translation (optional; we’ll fallback when absent)
  questions: Question[]        // preferably MCQs per schema above
}
```

## 7) Implementation Checklist (for each new practice screen)
- [ ] Entry card on the lesson page (“Start … Practice”) with short description
- [ ] Progress bar (Practice n of N)
- [ ] Per‑question feedback and locking
- [ ] Per‑question celebration on correct
- [ ] Incorrect feedback with the correct answer displayed
- [ ] Next/Previous navigation
- [ ] Completion page (score, percentage, message, single action)
- [ ] For Listening/Reading: audio play/stop + sentence highlighting (Reading also shows translation)

## 8) Developer Notes
- Prefer sentence‑level playback using Expo Speech with a reliable fallback timer based on word count (≈0.40–0.45s per word + small buffer).
- Keep helper styles and color tokens consistent; reuse when creating new screens.
- When in doubt, mirror the current ListeningPracticeScreen and ReadingPracticeScreen patterns.

These laws are considered app‑wide; new exercises must adhere without being asked explicitly.


