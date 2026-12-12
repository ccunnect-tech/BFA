import { useRef, useState } from "react";

// The empty form, used at the start and after sending.
const emptyForm = { name: "", message: "" };
// The shortest message we accept. Change it here and the whole form follows.
const MIN_MESSAGE_LENGTH = 10;

// This component renders a small "Say hello" form.
// There is no server yet, so sending opens the visitor's email app with the message filled in.
export function ContactForm({ email }) {
  // React topic: Forms (controlled inputs). The form values live in state.
  const [form, setForm] = useState(emptyForm);
  const [isSent, setIsSent] = useState(false);

  // React topic: useRef. A ref points at a real element on the page, here the name box.
  const nameInputRef = useRef(null);

  // React topic: Derived values. The error is worked out from the form on every render.
  const error =
    form.message.length > 0 && form.message.trim().length < MIN_MESSAGE_LENGTH
      ? `Please write at least ${MIN_MESSAGE_LENGTH} characters.`
      : "";
  const canSend = form.name.trim() !== "" && form.message.trim().length >= MIN_MESSAGE_LENGTH;

  // This function runs on every key press and saves the new value.
  // event.target.name is "name" or "message", so one function serves both boxes.
  function handleChange(event) {
    const { name, value } = event.target;
    // React topic: State with objects. Copy the old object (...form), then change one field.
    // Never change state directly, like form.name = value.
    setForm({ ...form, [name]: value });
  }

  // This function runs when the form is sent.
  function handleSubmit(event) {
    // Stop the browser from reloading the page, the normal form behaviour.
    event.preventDefault();
    if (!canSend) return;

    const subject = encodeURIComponent(`Hello from ${form.name}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

    setForm(emptyForm);
    setIsSent(true);
  }

  // This function clears the thank-you note and puts the cursor back in the name box.
  function writeAnother() {
    setIsSent(false);
    // React draws the form again first, then we focus it.
    setTimeout(() => nameInputRef.current?.focus(), 0);
  }

  // React topic: Conditional rendering with an early return.
  if (isSent) {
    return (
      <div className="contact-form" role="status">
        <p>Thank you! Your email app should open with your message.</p>
        <button className="secondary-button" type="button" onClick={writeAnother}>
          Write another message
        </button>
      </div>
    );
  }

  return (
    // React topic: Events. onSubmit runs handleSubmit when the button is pressed or Enter is hit.
    <form className="contact-form" onSubmit={handleSubmit}>
      {/* JSX uses htmlFor instead of for, because "for" is a JavaScript word. */}
      <label htmlFor="contact-name">Your name</label>
      <input
        id="contact-name"
        name="name"
        ref={nameInputRef}
        // Controlled input: React decides what the box shows (value),
        // and every change goes through handleChange (onChange).
        value={form.name}
        onChange={handleChange}
        autoComplete="name"
      />

      <label htmlFor="contact-message">Message</label>
      <textarea
        id="contact-message"
        name="message"
        rows={4}
        value={form.message}
        onChange={handleChange}
      />
      <p className="form-hint">
        {form.message.length} characters
        {error && <span className="error-text"> · {error}</span>}
      </p>

      {/* The button is disabled until the form is filled in properly. */}
      <button className="primary-button" type="submit" disabled={!canSend}>
        Send message
      </button>
    </form>
  );
}
