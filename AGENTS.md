# UI rules

- Keep mobile keyboard visibility handling in the shared Input component, preserving caller focus/blur handlers and cleaning up listeners; all draft and saved-entry fields need the same protection in embedded previews.