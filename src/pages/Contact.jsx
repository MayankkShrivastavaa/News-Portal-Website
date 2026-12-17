import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const contactEmail = "editorial@newssphere.example";
const contactPhone = "+91 11 0000 0100";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `NewsSphere enquiry: ${formData.get("reason")}`,
    );
    const message = encodeURIComponent(
      `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`,
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${message}`;
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-600">
          Contact NewsSphere
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          We welcome your feedback.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-gray-600">
          Share a suggestion, report a technical issue, or let us know about an
          article that needs attention.
        </p>
      </section>

      <section className="grid gap-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-[0.8fr_1.2fr] md:p-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">How can we help?</h2>
          <p className="mt-3 leading-7 text-gray-600">
            Choose the option that best describes your message. For corrections,
            include the article title and publisher so it is easy to identify.
          </p>

          <div className="mt-7 space-y-5">
            <div>
              <h3 className="font-semibold text-gray-900">Feedback</h3>
              <p className="mt-1 text-gray-600">
                Suggestions that could make NewsSphere easier to use.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Article correction</h3>
              <p className="mt-1 text-gray-600">
                Point out an issue with an article preview or its source details.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Technical issue</h3>
              <p className="mt-1 text-gray-600">
                Tell us what went wrong and which page or feature you were using.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-6">
            <h2 className="text-xl font-bold text-gray-900">Newsroom contact</h2>
            <div className="mt-5 space-y-4 text-gray-600">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt aria-hidden="true" className="mt-1 text-red-600" />
                <p>
                  NewsSphere Media House<br />
                  24 Editorial Avenue<br />
                  New Delhi, India 110001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone aria-hidden="true" className="text-red-600" />
                <a className="transition hover:text-red-600" href="tel:+911100000100">
                  {contactPhone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope aria-hidden="true" className="text-red-600" />
                <a
                  className="break-all transition hover:text-red-600"
                  href={`mailto:${contactEmail}`}
                >
                  {contactEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block font-medium text-gray-800">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block font-medium text-gray-800">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reason" className="mb-2 block font-medium text-gray-800">
              What is this about?
            </label>
            <select
              id="reason"
              name="reason"
              defaultValue="Feedback or suggestion"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
            >
              <option>Feedback or suggestion</option>
              <option>Article correction</option>
              <option>Technical issue</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block font-medium text-gray-800">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="7"
              minLength="10"
              required
              className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
          >
            Prepare email
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
