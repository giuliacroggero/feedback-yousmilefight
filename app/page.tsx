"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const googleReviewLink =
  "https://www.google.com/search?q=you+smile+fight&oq=you+smile+fight&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQABjvBTIHCAIQABjvBTIHCAMQABjvBTIGCAQQRRg9MgYIBRBFGD0yBggGEEUYPdIBCDQ0MTVqMGo3qAIAsAIA&sourceid=chrome&ie=UTF-8#lrd=0x94ce57722e47dcf1:0x31bfa0c86baf9bc1,3,,,,";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxT3QECNhTbKP1Bn-E1s5CAIRAAXSXVrSmk-OkO6KjWGAElVdKS5IKpuSq3XK9Dal4qZg/exec";

const whatsappLink =
  "https://wa.me/5511939478819?text=Oi!%20Quero%20falar%20sobre%20minha%20experi%C3%AAncia%20na%20You%20Smile%20Fight.";

const ratings = [
  { value: 1, emoji: "😞", label: "Ruim" },
  { value: 2, emoji: "😐", label: "Regular" },
  { value: 3, emoji: "🙂", label: "Boa" },
  { value: 4, emoji: "😊", label: "Muito boa" },
  { value: 5, emoji: "🤩", label: "Excelente" },
];

const returnOptions = [
  { value: "yes", emoji: "", title: "Com certeza", subtitle: "Volto sim" },
  { value: "maybe", emoji: "", title: "Talvez", subtitle: "Depende" },
  { value: "no", emoji: "", title: "Não", subtitle: "Não pretendo" },
];

type Step = "rating" | "details" | "return" | "good" | "bad";

function RatingButtons({
  selected,
  onSelect,
}: {
  selected: number | null;
  onSelect: (value: number) => void;
}) {
  return (
    <div className="mt-5 flex justify-between gap-2">
      {ratings.map((item) => (
        <button
          key={item.value}
          onClick={() => onSelect(item.value)}
          className={`h-14 w-14 rounded-2xl border text-2xl transition hover:scale-105 ${
            selected === item.value
              ? "border-[#F5C542] bg-[#2A2108] shadow-[0_0_20px_rgba(245,197,66,0.25)]"
              : "border-[#2A2A2A] bg-[#050505]"
          }`}
        >
          {item.emoji}
        </button>
      ))}
    </div>
  );
}

export default function FeedbackPage() {
  const [step, setStep] = useState<Step>("rating");
  const hasSubmitted = useRef(false);

  const [generalRating, setGeneralRating] = useState<number | null>(null);
  const [trainingRating, setTrainingRating] = useState<number | null>(null);
  const [teacherRating, setTeacherRating] = useState<number | null>(null);
  const [returnAnswer, setReturnAnswer] = useState<string | null>(null);

  function getLabel(value: number | null) {
    return ratings.find((item) => item.value === value)?.label;
  }

  function handleFirstContinue() {
    if (!generalRating) return;
    setStep("details");
  }

  function handleDetailsContinue() {
    if (!trainingRating || !teacherRating) return;
    setStep("return");
  }

async function handleFinish() {
  if (
    hasSubmitted.current ||
    !returnAnswer ||
    !generalRating ||
    !trainingRating ||
    !teacherRating
  )
    return;

  hasSubmitted.current = true;

  await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify({
      generalRating,
      trainingRating,
      teacherRating,
      returnAnswer,
    }),
  });

  const average = (generalRating + trainingRating + teacherRating) / 3;

  if (average >= 4 && returnAnswer !== "no") {
    setStep("good");
  } else {
    setStep("bad");
  }
}

  return (
    <main className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-5 py-10">
      <section className="w-full max-w-md text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-black tracking-wide">
            YOU SMILE FIGHT
          </h1>
          <p className="mt-2 text-sm tracking-[0.45em] text-[#F5C542]">
            SWEAT • SMILE • REPEAT
          </p>
        </div>

        {step === "rating" && (
          <div className="rounded-3xl border border-[#2A2A2A] bg-[#111111] p-7 shadow-2xl">
            <div className="mb-6 flex justify-center">
              <Image
                src="/logo.png"
                alt="You Smile Fight"
                width={95}
                height={95}
                className="rounded-full"
              />
            </div>

            <h2 className="text-3xl font-extrabold leading-tight">
              Como foi sua experiência hoje?
            </h2>

            <p className="mt-3 text-sm text-[#A0A0A0]">
              Sua opinião ajuda a You Smile Fight a evoluir.
            </p>

            <RatingButtons
              selected={generalRating}
              onSelect={setGeneralRating}
            />

            {generalRating && (
              <p className="mt-3 font-bold text-[#F5C542]">
                {getLabel(generalRating)}
              </p>
            )}

            <button
              onClick={handleFirstContinue}
              disabled={!generalRating}
              className="mt-8 w-full rounded-2xl bg-[#F5C542] py-4 text-lg font-extrabold text-black transition hover:bg-[#FFD95A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continuar
            </button>
          </div>
        )}

        {step === "details" && (
          <div className="rounded-3xl border border-[#2A2A2A] bg-[#111111] p-7 shadow-2xl">
            <h2 className="text-3xl font-extrabold leading-tight">
              Mais 2 perguntas rápidas
            </h2>

            <p className="mt-3 text-sm text-[#A0A0A0]">
              Como você avalia cada ponto?
            </p>

            <div className="mt-8">
              <h3 className="text-xl font-extrabold text-[#F5C542]">
                 Treino
              </h3>

              <RatingButtons
                selected={trainingRating}
                onSelect={setTrainingRating}
              />

              {trainingRating && (
                <p className="mt-3 font-bold text-[#F5C542]">
                  {getLabel(trainingRating)}
                </p>
              )}
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-extrabold text-[#F5C542]">
                 Professor(a)
              </h3>

              <RatingButtons
                selected={teacherRating}
                onSelect={setTeacherRating}
              />

              {teacherRating && (
                <p className="mt-3 font-bold text-[#F5C542]">
                  {getLabel(teacherRating)}
                </p>
              )}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <button
                onClick={() => setStep("rating")}
                className="rounded-2xl border border-[#2A2A2A] py-4 text-lg font-extrabold text-[#777777] transition hover:border-[#F5C542] hover:text-[#F5C542]"
              >
                Voltar
              </button>

              <button
                onClick={handleDetailsContinue}
                disabled={!trainingRating || !teacherRating}
                className="rounded-2xl bg-[#F5C542] py-4 text-lg font-extrabold text-black transition hover:bg-[#FFD95A] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continuar
              </button>
            </div>
          </div>
        )}

        {step === "return" && (
          <div className="rounded-3xl border border-[#2A2A2A] bg-[#111111] p-7 shadow-2xl">
            <h2 className="text-3xl font-extrabold leading-tight text-[#F5C542]">
              Você voltaria à You Smile Fight?
            </h2>

            <p className="mt-3 text-sm text-[#A0A0A0]">
              Última pergunta — promessa.
            </p>

            <div className="mt-8 space-y-4">
              {returnOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setReturnAnswer(option.value)}
                  className={`flex w-full items-center gap-5 rounded-2xl border p-5 text-left transition hover:scale-[1.01] ${
                    returnAnswer === option.value
                      ? "border-[#F5C542] bg-[#2A2108] shadow-[0_0_20px_rgba(245,197,66,0.2)]"
                      : "border-[#2A2A2A] bg-[#050505]"
                  }`}
                >
                  <span className="text-4xl">{option.emoji}</span>

                  <span>
                    <span className="block text-xl font-extrabold">
                      {option.title}
                    </span>
                    <span className="block text-sm text-[#A0A0A0]">
                      {option.subtitle}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <button
                onClick={() => setStep("details")}
                className="rounded-2xl border border-[#2A2A2A] py-4 text-lg font-extrabold text-[#777777] transition hover:border-[#F5C542] hover:text-[#F5C542]"
              >
                Voltar
              </button>

              <button
                onClick={handleFinish}
                disabled={!returnAnswer}
                className="rounded-2xl bg-[#F5C542] py-4 text-lg font-extrabold text-black transition hover:bg-[#FFD95A] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Finalizar
              </button>
            </div>
          </div>
        )}

        {step === "good" && (
          <div className="rounded-3xl border border-[#2A2A2A] bg-[#111111] p-8 shadow-2xl">
            <div className="mb-6 flex justify-center">
              <Image
                src="/logo.png"
                alt="You Smile Fight"
                width={110}
                height={110}
                className="rounded-full"
              />
            </div>

            <h2 className="text-4xl font-extrabold">Você mandou muito!</h2>

            <p className="mt-5 text-lg leading-relaxed text-[#A0A0A0]">
              Obrigada pelo feedback. Sua avaliação ajuda nossa comunidade a
              crescer e fortalece a You Smile Fight.
            </p>

            <a
              href={googleReviewLink}
              target="_blank"
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#F5C542] px-6 py-4 text-lg font-extrabold text-black transition hover:bg-[#FFD95A]"
            >
              ⭐ Avaliar no Google ↗
            </a>

            

            <button
              onClick={() => setStep("rating")}
              className="mt-5 text-sm text-[#777777] underline"
            >
              Voltar ao início
            </button>
          </div>
        )}

        {step === "bad" && (
          <div className="rounded-3xl border border-[#2A2A2A] bg-[#111111] p-8 shadow-2xl">
            <div className="mb-5 text-5xl">💬</div>

            <h2 className="text-3xl font-extrabold">Queremos melhorar</h2>

            <p className="mt-5 text-lg leading-relaxed text-[#A0A0A0]">
              Sentimos muito que sua experiência não tenha sido perfeita. Conta
              pra nossa equipe o que aconteceu.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-[#F5C542] px-6 py-4 text-lg font-extrabold text-black transition hover:bg-[#FFD95A]"
            >
              Falar com a equipe
            </a>

            <button
              onClick={() => setStep("rating")}
              className="mt-5 text-sm text-[#777777] underline"
            >
              Voltar ao início
            </button>
          </div>
        )}

        <p className="mt-8 text-sm text-[#666666]">
          Pesquisa de satisfação You Smile Fight
        </p>
      </section>
    </main>
  );
}