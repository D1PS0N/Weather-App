import { useState } from "react";
const empty = { name: "", email: "", message: "" };
export default function Contact() {
    const [form, setForm] = useState(empty);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
        setSent(false);
    };
    const validate = () => {
        const next = {};
        if (!form.name.trim())
            next.name = "Enter your name.";
        if (!/^\S+@\S+\.\S+$/.test(form.email))
            next.email = "Enter a valid email address, like name@example.com.";
        if (form.message.trim().length < 10)
            next.message = "Write at least 10 characters.";
        return next;
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const next = validate();
        setErrors(next);
        if (Object.keys(next).length === 0) {
            // No backend: a real app would POST `form` to an endpoint here.
            setSent(true);
            setForm(empty);
        }
    };
    return (<article className="prose">
      <h1>Contact</h1>
      <form onSubmit={handleSubmit} noValidate className="form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined}/>
          {errors.name && <p id="name-err" className="err">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined}/>
          {errors.email && <p id="email-err" className="err">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={6} value={form.message} onChange={handleChange} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined}/>
          {errors.message && <p id="message-err" className="err">{errors.message}</p>}
        </div>

        <button type="submit" className="btn btn-primary">Send message</button>
        {sent && <p className="ok" role="status">Message sent. Thanks for getting in touch.</p>}
      </form>
    </article>);
}
