import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaLayerGroup,
  FaSearch,
  FaNewspaper,
} from "react-icons/fa";

function About() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-red-600 px-6 py-14 text-center text-white sm:px-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-100">
          About NewsSphere
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          News, made easier to follow.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/90">
          NewsSphere brings headlines together in one place, so you can browse the
          topics you care about and find stories worth reading.
        </p>
      </section>

      <section className="py-14">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-bold text-gray-900">
            A simpler way to explore the news
          </h2>
          <p className="mt-3 leading-7 text-gray-600">
            Browse current headlines, choose a category, or search for a topic.
            Article cards bring the preview and publisher details together in
            one place.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <FaLayerGroup aria-hidden="true" className="text-2xl text-red-600" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              Browse by topic
            </h3>
            <p className="mt-2 leading-6 text-gray-600">
              Explore general headlines or focus on business, sports,
              technology, health, entertainment, and science.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <FaSearch aria-hidden="true" className="text-2xl text-red-600" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              Find a story
            </h3>
            <p className="mt-2 leading-6 text-gray-600">
              Search for a subject and see matching articles gathered in one
              place.
            </p>
          </article>

          <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <FaNewspaper aria-hidden="true" className="text-2xl text-red-600" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              Read from the source
            </h3>
            <p className="mt-2 leading-6 text-gray-600">
              NewsSphere displays article previews and source details. The full
              stories belong to their original publishers.
            </p>
          </article>
        </div>
      </section>

      <section className="rounded-xl bg-gray-50 px-6 py-8 sm:px-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Where the stories come from
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-gray-600">
          NewsSphere uses the GNews API to discover articles from news publishers.
          Headlines, summaries, images, and publication details are provided by
          that service. NewsSphere is a news browsing project, not a publisher or
          newsroom.
        </p>
      </section>

      <div className="mt-10 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
        >
          Explore the headlines <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}

export default About;
