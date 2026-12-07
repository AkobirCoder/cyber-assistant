"use client";

import { useState, type FormEvent } from "react";

const suggestedQuestions = [
  "Menga bank nomidan shubhali SMS keldi",
  "Akkauntimga begona odam kirgan bo‘lishi mumkin",
  "Firibgarga pul yuborib qo‘ydim",
];

type ChatSource = {
  title: string;
  url: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  verified?: boolean;
};

function isChatSource(value: unknown): value is ChatSource {
  if (typeof value !== "object" || value === null) return false;
  if (!("title" in value) || !("url" in value)) return false;
  if (typeof value.title !== "string" || typeof value.url !== "string") {
    return false;
  }

  try {
    const url = new URL(value.url);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isChatResponse(
  value: unknown,
): value is { answer: string; sources: ChatSource[]; verified: boolean } {
  if (typeof value !== "object" || value === null) return false;
  if (!("answer" in value) || !("sources" in value) || !("verified" in value)) {
    return false;
  }

  return (
    typeof value.answer === "string" &&
    Array.isArray(value.sources) &&
    value.sources.every(isChatSource) &&
    typeof value.verified === "boolean"
  );
}

function ShieldIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3 19 6v5c0 4.7-3 8-7 10-4-2-7-5.3-7-10V6l7-3Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m9 12 2 2 4-4"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 20 20"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.2 10h11.6m-4.8-4.8 4.8 4.8-4.8 4.8"
      />
    </svg>
  );
}

export default function Home() {
  const [question, setQuestion] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatError, setChatError] = useState("");
  const [hasConsent, setHasConsent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [urlStatus, setUrlStatus] = useState("");

  async function handleChatSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = question.trim();
    if (!message || !hasConsent || isSending) return;

    setChatError("");
    setChatMessages((current) => [...current, { role: "user", content: message }]);
    setQuestion("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, consent: true }),
      });
      let result: unknown;
      try {
        result = await response.json();
      } catch {
        throw new Error("Serverdan o‘qiladigan javob kelmadi.");
      }

      if (!response.ok) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "AI so‘rovini bajarib bo‘lmadi.";
        throw new Error(errorMessage);
      }
      if (!isChatResponse(result)) {
        throw new Error("Server javobining formati noto‘g‘ri.");
      }

      setChatMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: result.answer,
          sources: result.sources,
          verified: result.verified,
        },
      ]);
    } catch (error) {
      setChatError(
        error instanceof Error
          ? error.message
          : "So‘rov bajarilmadi. Keyinroq qayta urinib ko‘ring.",
      );
    } finally {
      setIsSending(false);
    }
  }

  function handleUrlSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUrlStatus(
      "Tekshiruv servisi hali ulanmagan. Kiritilgan havola hech qayerga yuborilmadi.",
    );
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-[#e5e9e5] bg-white/90">
        <div className="mx-auto flex max-w-295 items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Bosh sahifa">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f4ef] text-[#167257]">
              <ShieldIcon className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-[15px] font-bold tracking-tight text-[#18352b]">
                KiberYordam
              </span>
              <span className="block text-xs text-[#72827b]">
                Raqamli xavfsizlik bo‘yicha yo‘riqnoma
              </span>
            </span>
          </a>
          <nav aria-label="Asosiy navigatsiya" className="flex items-center gap-2 sm:gap-6">
            <a
              href="#assistant"
              className="rounded-lg px-2 py-2 text-sm font-medium text-[#53645d] transition hover:text-[#167257] sm:px-3"
            >
              AI yordamchi
            </a>
            <a
              href="#link-check"
              className="rounded-lg px-2 py-2 text-sm font-medium text-[#53645d] transition hover:text-[#167257] sm:px-3"
            >
              Havolani tekshirish
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-295 px-5 pb-12 pt-9 sm:px-8 sm:pt-12">
        <section className="mb-8 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9e8e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#24765c]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3a9b76]" />
            O‘zbek tilida sodda va xavfsiz tavsiyalar
          </div>
          <h1 className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#17352a] sm:text-[42px]">
            Internetda shubhangiz bormi?
            <span className="mt-1 block text-[#338267]">
              Xavfsiz keyingi qadamni toping.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#65756e]">
            Shubhali xabar, havola yoki akkaunt xavfsizligi haqida so‘rang.
            Shaxsiy ma’lumotlarni kiritmang.
          </p>
        </section>

        <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_0.85fr]">
          <section
            id="assistant"
            aria-labelledby="assistant-title"
            className="overflow-hidden rounded-2xl border border-[#e4e9e5] bg-white shadow-[0_8px_30px_rgba(27,54,42,0.04)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0ed] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f4ef] text-[#167257]">
                  <ShieldIcon />
                </span>
                <div>
                  <h2 id="assistant-title" className="font-semibold text-[#1d382e]">
                    Kiberxavfsizlik yordamchisi
                  </h2>
                  <p className="mt-0.5 text-xs text-[#78867f]">
                    Savolingizni o‘zbek tilida yozing
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#f3f4f2] px-3 py-1.5 text-xs font-medium text-[#65736c]">
                OpenAI web qidiruvi
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <div
                aria-live="polite"
                className="max-h-[420px] min-h-36 space-y-4 overflow-y-auto rounded-xl border border-[#d9e4dd] bg-[#f8faf8] p-4"
              >
                {chatMessages.length === 0 && (
                  <div className="flex h-full min-h-28 flex-col items-center justify-center text-center">
                    <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#39846a] shadow-sm">
                      <ShieldIcon className="h-5 w-5" />
                    </span>
                    <p className="font-semibold text-[#29483b]">
                      Savolingizga ochiq manbalar asosida javob izlanadi
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-6 text-[#748179]">
                      Javobda manbalar ko‘rsatiladi. Havola qidiruvi zararli
                      URL’ni skanerlash hisoblanmaydi.
                    </p>
                  </div>
                )}
                {chatMessages.map((chatMessage, index) => (
                  <article
                    key={`${chatMessage.role}-${index}`}
                    className={`rounded-xl px-4 py-3 ${
                      chatMessage.role === "user"
                        ? "ml-6 bg-[#e8f4ef] text-[#29483b]"
                        : "mr-4 border border-[#e5ebe6] bg-white text-[#3d5147]"
                    }`}
                  >
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-[#718078]">
                      {chatMessage.role === "user"
                        ? "Siz"
                        : chatMessage.verified
                          ? "AI javobi · manbalar keltirilgan"
                          : "Manba topilmadi"}
                    </p>
                    <p className="whitespace-pre-wrap text-sm leading-6">
                      {chatMessage.content}
                    </p>
                    {chatMessage.sources && chatMessage.sources.length > 0 && (
                      <div className="mt-3 border-t border-[#edf0ed] pt-3">
                        <p className="mb-2 text-xs font-semibold text-[#62736a]">
                          OpenAI web qidiruvida keltirilgan manbalar
                        </p>
                        <ul className="space-y-1.5">
                          {chatMessage.sources.map((source) => (
                            <li key={source.url}>
                              <a
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="break-all text-xs leading-5 text-[#21795d] underline decoration-[#b4d2c2] underline-offset-2 hover:text-[#155c43]"
                              >
                                {source.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-2 text-[11px] leading-4 text-[#849088]">
                          Havolalar AI qidiruvida keltirilgan manbalardir; bu
                          rasmiy tasdiq yoki xavfsizlik skani emas.
                        </p>
                      </div>
                    )}
                  </article>
                ))}
                {isSending && (
                  <p role="status" className="text-sm text-[#65756e]">
                    Ochiq manbalar qidirilmoqda…
                  </p>
                )}
              </div>

              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#87938d]">
                  Namunaviy savollar
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setQuestion(item);
                        setChatError("");
                      }}
                      className="rounded-full border border-[#e1e8e3] bg-white px-3 py-2 text-left text-xs text-[#52645a] transition hover:border-[#a9cdbb] hover:bg-[#f6faf7]"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleChatSubmit} className="mt-5">
                <label htmlFor="question" className="sr-only">
                  Savolingiz
                </label>
                <div className="rounded-xl border border-[#dfe6e1] bg-white p-2 transition focus-within:border-[#78ad96] focus-within:ring-4 focus-within:ring-[#eaf4ee]">
                  <textarea
                    id="question"
                    name="question"
                    value={question}
                    onChange={(event) => {
                      setQuestion(event.target.value);
                      setChatError("");
                    }}
                    rows={3}
                    maxLength={2000}
                    required
                    placeholder="Masalan: shubhali SMS oldim, nima qilay?"
                    className="w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-6 text-[#263b31] outline-none placeholder:text-[#9aa69f]"
                  />
                  <label className="flex cursor-pointer items-start gap-2 border-t border-[#edf0ed] px-2 py-3 text-xs leading-5 text-[#68766f]">
                    <input
                      type="checkbox"
                      checked={hasConsent}
                      onChange={(event) => setHasConsent(event.target.checked)}
                      required
                      className="mt-1 h-4 w-4 shrink-0 accent-[#21795d]"
                    />
                    <span>
                      Savolim OpenAI va uning web-qidiruv xizmatiga yuborilishini
                      tushunaman. Parol, SMS-kod, shaxsiy hujjat yoki bank
                      ma’lumotini kiritmayman. Ilova suhbat tarixini bazaga
                      saqlamaydi;{" "}
                      <a
                        href="https://openai.com/policies/privacy-policy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#21795d] underline underline-offset-2"
                      >
                        OpenAI maxfiylik siyosati
                      </a>{" "}
                      qo‘llanadi.
                    </span>
                  </label>
                  <div className="flex items-center justify-between gap-3 border-t border-[#edf0ed] px-2 pt-2">
                    <span className="text-[11px] text-[#89958e]">
                      Maxfiy ma’lumot yubormang.
                    </span>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#21795d] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#17674e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21795d] disabled:cursor-wait disabled:opacity-60"
                    >
                      {isSending ? "Kutilmoqda" : "Yuborish"}
                      <ArrowIcon />
                    </button>
                  </div>
                </div>
                {chatError && (
                  <p
                    role="alert"
                    aria-live="polite"
                    className="mt-3 rounded-lg bg-[#f1f5f2] px-3 py-2.5 text-sm leading-5 text-[#52645a]"
                  >
                    {chatError}
                  </p>
                )}
              </form>
            </div>
          </section>

          <section
            id="link-check"
            aria-labelledby="link-check-title"
            className="rounded-2xl border border-[#e4e9e5] bg-white p-5 shadow-[0_8px_30px_rgba(27,54,42,0.04)] sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff3df] text-[#a66a16]">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 13a5 5 0 0 0 7.07 0l2-2A5 5 0 0 0 12 3.93l-1.15 1.15m3.15 5.92a5 5 0 0 0-7.07 0l-2 2A5 5 0 0 0 12 19.07l1.15-1.15"
                  />
                </svg>
              </span>
              <div>
                <h2 id="link-check-title" className="font-semibold text-[#1d382e]">
                  Shubhali havolani tekshirish
                </h2>
                <p className="mt-1 text-sm leading-6 text-[#75827b]">
                  Havolani ochmasdan, tekshiruv natijasini so‘rang.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#f0dfc2] bg-[#fffaf1] p-4">
              <p className="text-sm font-semibold text-[#795218]">
                Havolani bosmang
              </p>
              <ul className="mt-2 space-y-1.5 text-sm leading-5 text-[#806b4e]">
                <li>Unga parol yoki SMS-kod kiritmang.</li>
                <li>Karta raqami va bank ma’lumotlarini bermang.</li>
              </ul>
            </div>

            <form onSubmit={handleUrlSubmit} className="mt-5">
              <label
                htmlFor="suspicious-url"
                className="mb-2 block text-sm font-medium text-[#41554a]"
              >
                Shubhali URL
              </label>
              <input
                id="suspicious-url"
                name="url"
                type="url"
                placeholder="https://misol.uz/..."
                autoComplete="url"
                spellCheck={false}
                required
                className="h-11 w-full rounded-lg border border-[#dfe6e1] bg-white px-3 text-sm text-[#263b31] outline-none transition placeholder:text-[#a0aaa4] focus:border-[#78ad96] focus:ring-4 focus:ring-[#eaf4ee]"
              />
              <button
                type="submit"
                className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#21795d] px-4 text-sm font-semibold text-white transition hover:bg-[#17674e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21795d]"
              >
                Tekshiruvni so‘rash
                <ArrowIcon />
              </button>
              {urlStatus && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 rounded-lg bg-[#f1f5f2] px-3 py-2.5 text-sm leading-5 text-[#52645a]"
                >
                  {urlStatus}
                </p>
              )}
            </form>

            <div className="mt-5 border-t border-[#edf0ed] pt-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.07em] text-[#87938d]">
                  Tashqi tekshiruv manbalari
                </p>
                <span className="rounded-full bg-[#f3f4f2] px-2.5 py-1 text-[11px] font-medium text-[#68756e]">
                  Ulanmagan
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#849088]">
                Hozircha tekshiruv natijasi yo‘q. Manbalar ishlamaganda
                natijani tasdiqlangan deb ko‘rsatmaymiz.
              </p>
            </div>
          </section>
        </div>

        <section
          aria-labelledby="incident-title"
          className="mt-5 rounded-2xl border border-[#e4e9e5] bg-white p-5 sm:p-6"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xs">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#39846a]">
                Zarar ko‘rgan bo‘lsangiz
              </p>
              <h2
                id="incident-title"
                className="mt-2 text-lg font-semibold text-[#1d382e]"
              >
                Avval hisoblaringizni himoyalang
              </h2>
            </div>
            <ol className="grid flex-1 gap-4 sm:grid-cols-3">
              <li className="text-sm leading-6 text-[#65756e]">
                <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#e8f4ef] text-xs font-bold text-[#21795d]">
                  1
                </span>
                Bankka uning rasmiy ilovasi yoki rasmiy aloqa kanali orqali
                darhol murojaat qiling.
              </li>
              <li className="text-sm leading-6 text-[#65756e]">
                <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#e8f4ef] text-xs font-bold text-[#21795d]">
                  2
                </span>
                Toza qurilmadan parolni almashtiring, faol seanslarni yoping
                va qo‘shimcha himoyani yoqing.
              </li>
              <li className="text-sm leading-6 text-[#65756e]">
                <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#e8f4ef] text-xs font-bold text-[#21795d]">
                  3
                </span>
                Dalillarni saqlang. Rasmiy murojaat kanalini faqat
                tasdiqlangan davlat manbasidan toping.
              </li>
            </ol>
          </div>
          <p className="mt-5 border-t border-[#edf0ed] pt-4 text-xs leading-5 text-[#849088]">
            Rasmiy murojaat havolalari keyingi bosqichda tekshirilgan manbalar
            asosida qo‘shiladi. Bu yordamchi rasmiy organ xodimi emas va rasmiy
            qaror yoki tergov xulosasini bera olmaydi.
          </p>
        </section>
      </main>

      <footer className="border-t border-[#e5e9e5] bg-white">
        <div className="mx-auto flex max-w-295 flex-col gap-2 px-5 py-5 text-xs leading-5 text-[#849088] sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>KiberYordam — xavfsiz raqamli odatlar uchun axborot interfeysi.</p>
          <p>
            Chat savoli rozilik bilan OpenAI’ga yuboriladi; URL tekshiruv formasi
            hali ulanmagan.
          </p>
        </div>
      </footer>
    </div>
  );
}
