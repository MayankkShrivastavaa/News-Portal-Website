import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";

const NewsDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  let storedArticle = null;

  try {
    storedArticle = JSON.parse(sessionStorage.getItem("selectedNews"));
  } catch {
    storedArticle = null;
  }

  const article =
    location.state?.article?.id === id
      ? location.state.article
      : storedArticle?.id === id
        ? storedArticle
        : null;

  if (!article) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Article preview unavailable
        </h1>
        <p className="mt-3 text-gray-600">
          Open an article from the headlines to view its preview.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
        >
          Back to headlines
        </Link>
      </main>
    );
  }

  const publishedDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const articleContent = article.content?.replace(/\s*\[\d+ chars?\]$/, "");

  return (
    <main className="min-h-[70vh] bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="font-medium text-gray-600 transition hover:text-red-600 focus:outline-none focus:underline"
        >
          &larr; Back to headlines
        </Link>

        <article className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <section
            className={`grid ${article.image ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}
          >
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                <span className="font-semibold uppercase tracking-wide text-red-600">
                  {article.source?.name || "News source"}
                </span>
                {publishedDate && (
                  <>
                    <span aria-hidden="true" className="text-gray-300">
                      |
                    </span>
                    <time
                      dateTime={article.publishedAt}
                      className="text-gray-500"
                    >
                      {publishedDate}
                    </time>
                  </>
                )}
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                {article.title}
              </h1>

              {article.description && (
                <p className="mt-5 text-lg leading-8 text-gray-600">
                  {article.description}
                </p>
              )}
            </div>

            {article.image && (
              <div className="min-h-64 bg-gray-100 sm:min-h-80 lg:min-h-[430px]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-64 w-full object-cover sm:h-80 lg:h-full lg:min-h-[430px]"
                />
              </div>
            )}
          </section>

          <section className="grid gap-10 border-t border-gray-200 p-6 sm:p-10 lg:grid-cols-[1fr_300px] lg:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Article preview
              </p>
              {articleContent ? (
                <p className="mt-4 whitespace-pre-line text-lg leading-8 text-gray-700">
                  {articleContent}
                </p>
              ) : (
                <p className="mt-4 leading-7 text-gray-600">
                  A preview for this article is not available. Visit the
                  original publisher to read the full story.
                </p>
              )}
            </div>

            <aside className="h-fit rounded-xl bg-gray-50 p-6">
              <p className="text-sm font-medium text-gray-500">Original source</p>
              <h2 className="mt-1 text-xl font-bold text-gray-900">
                {article.source?.name || "News publisher"}
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                NewsSphere provides a short preview. Continue to the publisher for
                the complete article.
              </p>

              {article.url && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
                >
                  Read full story <span aria-hidden="true">&rarr;</span>
                </a>
              )}
            </aside>
          </section>
        </article>
      </div>
    </main>
  );
};

export default NewsDetails;
