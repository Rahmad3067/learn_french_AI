# Writing Practice Rules & Validation

## Overview

All writing practices in the app (A1 and A2 levels) must be validated using AI grammar checking and form validation. This document outlines the rules and validation logic that must be applied to all writing exercises.

---

## 📋 Form Validation Rules

### Required Validations for All Form Fields

#### 1. **Nom (Last Name)**
- ✅ **Minimum length**: 2 characters
- ✅ **Capitalization**: Must start with a capital letter
- ✅ **Example**: "Martin", "Dupont", "Bernard"

#### 2. **Prénom (First Name)**
- ✅ **Minimum length**: 2 characters
- ✅ **Capitalization**: Must start with a capital letter
- ✅ **Example**: "Marie", "Jean", "Sophie"

#### 3. **Adresse (Address)**
- ✅ **Must include**: Street number (digits)
- ✅ **Should include**: Street type (rue, avenue, boulevard, place, chemin, impasse, allée)
- ✅ **Capitalization**: 
  - Street types (rue, avenue, boulevard) should be lowercase
  - Proper nouns should be capitalized
  - Articles (de, du, des, la, le, les) should be lowercase
- ✅ **Example**: "15 rue de la Paix", "42 avenue des Champs-Élysées"

#### 4. **Ville (City)**
- ✅ **Minimum length**: 2 characters
- ✅ **Capitalization**: Each word should be capitalized
- ✅ **Example**: "Paris", "Le Kremlin-Bicêtre", "Lyon"

#### 5. **Code postal (Postal Code)**
- ✅ **Format**: Exactly 5 digits
- ✅ **Example**: "75001", "94270", "69001"

#### 6. **Nationalité (Nationality)**
- ✅ **Must be**: Valid French nationality word
- ✅ **Supported nationalities**:
  - French: française (f), français (m)
  - American: américaine (f), américain (m)
  - Afghan: afghane (f), afghan (m)
  - English: anglaise (f), anglais (m)
  - German: allemande (f), allemand (m)
  - Spanish: espagnole (f), espagnol (m)
  - Italian: italienne (f), italien (m)
  - Portuguese: portugaise (f), portugais (m)
  - Canadian: canadienne (f), canadien (m)
  - Belgian: belge (f/m)
  - Swiss: suisse (f/m)
  - Chinese: chinoise (f), chinois (m)
  - Japanese: japonaise (f), japonais (m)
  - Korean: coréenne (f), coréen (m)
  - Indian: indienne (f), indien (m)
  - Brazilian: brésilienne (f), brésilien (m)
  - Mexican: mexicaine (f), mexicain (m)
  - Australian: australienne (f), australien (m)
- ✅ **Capitalization**: Should start with a capital letter
- ✅ **Example**: "Française", "Afghane", "Américaine"

#### 7. **Date de naissance (Date of Birth)** - Optional
- ✅ **Format**: DD/MM/YYYY
- ✅ **Validation**: 
  - Day: 1-31
  - Month: 1-12
  - Year: 1900 to current year
- ✅ **Example**: "15/03/1990", "01/12/2000"

#### 8. **Téléphone (Phone)** - Optional
- ✅ **Format**: 10 digits starting with 0
- ✅ **Accepts**: With or without spaces
- ✅ **Example**: "06 12 34 56 78" or "0612345678"

#### 9. **Email** - Optional
- ✅ **Format**: Standard email format (name@example.com)
- ✅ **Example**: "jean@email.com", "marie.dupont@gmail.com"

### Form Validation Scoring

- **Base Score**: 70 points
- **Perfect form** (all correct, no errors): 90 points
- **Mostly correct** (more strengths than errors): 75 points
- **Many errors** (more errors than strengths): 50 points
- **Penalties**: -5 points per error
- **Bonuses**: +2 points per strength
- **Suggestion penalty**: -1 point per suggestion

---

## ✍️ Grammar Checking Rules for Text Writing

### Required Validations for All Text Writing Tasks

#### 1. **Language Detection**
- ✅ **Critical**: Must detect if user wrote in English instead of French
- ✅ **Penalty**: Very low score (10-20%) if English detected
- ✅ **Error message**: "⚠️ You wrote in English! This is a French writing practice. Please write your message in French."

#### 2. **Length Requirements**

**A1 Level:**
- ✅ **Messages/Postcards**: Minimum 15 words, aim for 20-30 words
- ✅ **Penalty**: If less than 5 words, very low score (20-30%)

**A2 Level:**
- ✅ **Messages**: Minimum 30 words, aim for 40-60 words
- ✅ **Emails (Thank you)**: Minimum 50 words, aim for 50-80 words
- ✅ **Emails (Trip description)**: Minimum 80 words, aim for 80-100 words
- ✅ **Penalty**: If less than 5 words, very low score (20-30%)

#### 3. **French Greetings** (for message, email, postcard types)
- ✅ **Required**: Should start with a greeting
- ✅ **Valid greetings**: "Bonjour", "Salut", "Bonsoir"
- ✅ **Error if missing**: "Consider starting with a greeting (Bonjour, Salut, etc.)"
- ✅ **Strength if present**: "✓ Good use of French greetings"

#### 4. **French Closings** (for email, letter types)
- ✅ **Required**: Should include a closing
- ✅ **Valid closings**: "Cordialement", "Bien à vous", "Bisous", "À bientôt", "Merci", "Salutations"
- ✅ **Error if missing**: "Consider adding a closing (Cordialement, Bisous, etc.)"
- ✅ **Strength if present**: "✓ Appropriate closing found"

#### 5. **Capitalization**
- ✅ **Proper nouns**: Must be capitalized (Paris, Lyon, Marseille, France)
- ✅ **Error if missing**: "Capitalize proper nouns: [name]"

#### 6. **Punctuation**
- ✅ **Required**: Should end with proper punctuation (. ! ?)
- ✅ **Error if missing**: "Consider ending with proper punctuation (. ! ?)"

#### 7. **Verb Tense Usage** (Context-specific)

**For Trip Descriptions (A2):**
- ✅ **Should use**: Passé composé (past tense)
- ✅ **Examples**: "J'ai visité", "Nous sommes allés", "Il a vu"
- ✅ **Suggestion if missing**: "Consider using past tense (passé composé) to describe your trip"
- ✅ **Strength if present**: "✓ Good use of past tense (passé composé)"

#### 8. **Grammar Structure**
- ✅ **Check for**: Basic verb conjugations
- ✅ **Check for**: Agreement issues (gender/number)
- ✅ **Check for**: Common mistakes (e.g., "je suis" instead of "je vais" for future)

### Grammar Check Scoring

- **Base Score by Word Count**:
  - 40+ words: 70 points
  - 20-39 words: 60 points
  - 10-19 words: 50 points
  - 5-9 words: 40 points
  - <5 words: 20-30 points (penalty)
- **Bonuses**: +2 points per strength
- **Penalties**: -1 point per error, -0.5 points per suggestion
- **English detection**: Maximum 20 points (critical penalty)

---

## 📊 Feedback Display Rules

### All Writing Practices Must Show:

1. **Score Badge** (0-100%)
   - Green badge: ≥70%
   - Yellow badge: <70%

2. **Overall Feedback Message**
   - Based on score: Excellent, Good work, Not bad, Needs improvement, Keep practicing

3. **Strengths Section** (Green box)
   - List all correct elements
   - Format: "✓ [strength description]"

4. **Errors Section** (Red box)
   - List all errors to fix
   - Format: "• [error message]"
   - Include severity (critical, major, minor)

5. **Suggestions Section** (Yellow box)
   - List all improvement suggestions
   - Format: "• [suggestion message]"

6. **Continue Button**
   - Text: "Continue to Next Task →" or "Finish" (if last task)
   - Action: Navigate to next task or completion screen

---

## 🎯 Task Type Requirements

### Form Tasks
- ✅ Validate all required fields are filled
- ✅ Run `validateForm()` function
- ✅ Display form validation feedback
- ✅ User must click "Continue" after reviewing feedback

### Message Tasks (A1 & A2)
- ✅ Validate text is not empty
- ✅ Run `checkGrammar()` function
- ✅ Check for French language (not English)
- ✅ Check word count requirements
- ✅ Check for greetings
- ✅ Display grammar check feedback
- ✅ User must click "Continue" after reviewing feedback

### Postcard Tasks (A1)
- ✅ Validate text is not empty
- ✅ Run `checkGrammar()` function
- ✅ Check for French language (not English)
- ✅ Check word count (20-30 words for A1)
- ✅ Check for greetings
- ✅ Display grammar check feedback
- ✅ User must click "Continue" after reviewing feedback

### Email Tasks (A2)
- ✅ Validate text is not empty
- ✅ Run `checkGrammar()` function
- ✅ Check for French language (not English)
- ✅ Check word count (50-100 words depending on task)
- ✅ Check for greetings
- ✅ Check for closings
- ✅ Check for appropriate tense usage (if trip description)
- ✅ Display grammar check feedback
- ✅ User must click "Continue" after reviewing feedback

### Letter Tasks (A2)
- ✅ Validate text is not empty
- ✅ Run `checkGrammar()` function
- ✅ Check for French language (not English)
- ✅ Check word count (80-100 words)
- ✅ Check for greetings
- ✅ Check for closings
- ✅ Display grammar check feedback
- ✅ User must click "Continue" after reviewing feedback

---

## 🔄 Implementation Requirements

### For All New Writing Practices:

1. **Must implement**:
   - Form validation (if type is 'form')
   - Grammar checking (if type is 'message', 'postcard', 'email', 'letter')
   - Feedback display with score, errors, suggestions, strengths
   - Continue button to proceed to next task

2. **Must NOT**:
   - Skip validation and go directly to next task
   - Show feedback without allowing user to review
   - Allow proceeding without validation

3. **Code Structure**:
   ```javascript
   const handleSubmit = async () => {
     if (currentTask.type === 'form') {
       // Validate form
       const feedback = await validateForm(formData);
       setGrammarFeedback(feedback);
     } else {
       // Check grammar
       const feedback = await checkGrammar(writing);
       setGrammarFeedback(feedback);
     }
   };
   ```

---

## 📝 Future Development

When adding new writing practice types or levels:

1. **Add new task type**: Define validation rules in this document first
2. **Update `validateForm()`**: Add new field validations if needed
3. **Update `checkGrammar()`**: Add new grammar checks if needed
4. **Test thoroughly**: Ensure all validations work correctly
5. **Update this document**: Document new rules and validations

---

## ✅ Checklist for Adding New Writing Practices

- [ ] Define task type (form, message, postcard, email, letter)
- [ ] Set appropriate word count requirements
- [ ] Define validation rules for the task type
- [ ] Implement validation in `validateForm()` or `checkGrammar()`
- [ ] Test with correct inputs
- [ ] Test with incorrect inputs (English, wrong format, etc.)
- [ ] Verify feedback displays correctly
- [ ] Verify user can proceed after feedback
- [ ] Update this document with new rules (if applicable)

---

## 🚨 Critical Rules

1. **NEVER** allow users to proceed without validation
2. **ALWAYS** show feedback before allowing navigation to next task
3. **ALWAYS** detect English input and provide critical feedback
4. **ALWAYS** validate format requirements (dates, postal codes, phone numbers, etc.)
5. **ALWAYS** provide specific, actionable feedback (not generic messages)

---

## 📚 Examples

### Example: Correct Form Submission
```
Nom: "Martin" ✓
Prénom: "Marie" ✓
Adresse: "15 rue de la Paix" ✓
Ville: "Paris" ✓
Code postal: "75001" ✓
Nationalité: "Française" ✓

Score: 90%
Feedback: "Excellent! Your form is filled correctly with only minor suggestions for improvement."
```

### Example: Incorrect Form Submission
```
Nom: "martin" ❌ (should be capitalized)
Prénom: "marie" ❌ (should be capitalized)
Adresse: "rue de la paix" ❌ (missing street number)
Ville: "paris" ❌ (should be capitalized)
Code postal: "750" ❌ (should be 5 digits)
Nationalité: "french" ❌ (should be French word: "française")

Score: 45%
Feedback: "Your form needs improvement. Please review the errors and try again."
Errors:
- Last name (Nom) should start with a capital letter.
- First name (Prénom) should start with a capital letter.
- Address (Adresse) should include a street number (e.g., "15 rue de la Paix").
- City (Ville) should have each word capitalized (e.g., "Paris").
- Postal code (Code postal) should be exactly 5 digits (e.g., "75001").
- Nationality (Nationalité) should be a valid French nationality word (e.g., "française", "américaine").
```

### Example: Correct Text Writing (A1 Message)
```
Input: "Salut! Comment vas-tu? Moi, je vais bien. À bientôt! Marie"

Score: 85%
Feedback: "Excellent! Your writing is very good with only minor suggestions for improvement."
Strengths:
- ✓ Good use of French greetings
Errors: None
Suggestions: None
```

### Example: Incorrect Text Writing (English Input)
```
Input: "hello what?"

Score: 10%
Feedback: "This is a French writing exercise. Please write your response in French, not English."
Errors:
- ⚠️ You wrote in English! This is a French writing practice. Please write your message in French.
```

---

## 📖 References

- See `EXERCISE_LAWS.md` for general exercise rules
- See `screens/WritingPracticeScreen.js` for implementation
- See `data/curriculum.js` for writing task definitions

---

**Last Updated**: 2024
**Version**: 1.0

