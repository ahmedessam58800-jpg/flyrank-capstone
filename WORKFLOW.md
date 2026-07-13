# AI-Assisted Development Workflow Comparison

## Overview

For this exercise, I built the same capstone-relevant feature twice: a settings form with client-side validation. The first version was created on the `round-one-vague-prompt` branch using a short and vague prompt. The second version was created on the `round-two-detailed-prompt` branch using a detailed prompt with file names, validation rules, accessibility requirements, constraints, and expected behavior.

## Round One: Vague Prompt

The first prompt was:

> Build a simple settings form with validation for this project.

Cursor made many decisions without clarification. It created a larger form containing fields such as display name, email, username, biography, theme, and notification preferences. The form worked and displayed validation errors, but the generated solution was broader than the feature I originally had in mind.

The vague prompt produced 515 lines across three files. Reviewing it required more effort because I had to discover the validation rules and behavior after the code had already been generated.

## Round Two: Detailed Prompt

The second prompt specified exactly three files, the required fields, validation behavior, accessibility expectations, responsive design, and restrictions against frameworks and external assets.

This version was more focused and contained 438 lines. It included semantic HTML, visible labels, inline error messages, accessibility attributes, keyboard-friendly controls, and a success message without reloading the page. The validation rules were also easier to verify because they matched the prompt directly.

## Comparison

Both branches ran successfully and blocked invalid submissions. However, the detailed prompt produced a more predictable and reviewable result. It reduced unnecessary fields, defined clear acceptance criteria, and made accessibility part of the initial implementation rather than something to check later.

The main AI mistake I caught was scope expansion in the first round. Cursor added extra fields and behaviors because the vague prompt did not define boundaries. The output was functional, but it was more complex than necessary.

## Lessons Learned

A strong prompt should name the files, define expected behavior, include edge cases, state accessibility requirements, and explain what must not be changed. AI-generated code must still be opened in the browser, tested with empty and valid values, and reviewed before committing. Precise prompts reduce review effort, but verification remains necessary.