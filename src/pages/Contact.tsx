import { useRef } from "react";
import emailjs from "emailjs-com";

const Contact: React.FC = () => {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    emailjs.sendForm(
      "service_wgaw9nq",
      "template_5b6ikqp",
      form.current,
      "TCnQ08Fg34IUDqAP4"
    ).then(
      () => alert("Message sent ✅"),
      (error) => alert("Error: " + error.text)
    );
  };

  return (
    <section className="p-8 min-h-screen flex justify-center items-center">
   <form
  ref={form}
  onSubmit={sendEmail}
  className="bg-white shadow-md rounded-lg p-6 space-y-4 w-full max-w-md mx-auto"
>
  <h2 className="text-2xl font-bold text-center mb-4">Contact Me</h2>

  <input
    name="user_name"
    placeholder="Your Name"
    className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
  />

  <input
    name="user_email"
    placeholder="Your Email"
    className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
  />

  <textarea
    name="message"
    placeholder="Your Message"
    rows={5}
    className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
  />

  <button
    type="submit"
    className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors"
  >
    Send Message
  </button>
</form>
    </section>
  );
};

export default Contact;