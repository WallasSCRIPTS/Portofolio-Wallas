/**
 * HelpfulRating — port inspirado no componente do KokonutUI (MIT).
 * @author: @kokonutui
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
} from "motion/react";
import { useId, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

const LEVELS = [
  { key: "awful", color: "#f43f5e", mouth: -13, brow: 6, eye: 6 },
  { key: "bad", color: "#f97316", mouth: -6, brow: 3, eye: 6 },
  { key: "ok", color: "#a1a1aa", mouth: 0, brow: 0, eye: 6 },
  { key: "good", color: "#0ea5e9", mouth: 9, brow: 0, eye: 5.5 },
  { key: "love", color: "#10b981", mouth: 17, brow: 0, eye: 3 },
];

const LOW_REASONS = ["hard", "example", "old", "broken"];
const HIGH_REASONS = ["clear", "examples", "fast"];

const EASE_OUT = [0.23, 1, 0.32, 1];
const FACE = { type: "spring", stiffness: 400, damping: 30 };
const SLIDE = { type: "spring", stiffness: 500, damping: 38 };
const MIDDLE = 2;
const join = (...parts) => parts.filter(Boolean).join(" ");

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function HelpfulRating({
  question,
  onSubmit,
  className = "",
}) {
  const { t } = useLanguage();
  const prompt = question ?? t("feedback.question");
  const levelLabel = (item) => t(`feedback.levels.${item.key}`);
  const uid = useId();
  const [rating, setRating] = useState(null);
  const [preview, setPreview] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const buttons = useRef([]);

  const shown = preview ?? rating ?? MIDDLE;
  const level = sent
    ? { ...LEVELS[4], color: LEVELS[shown].color }
    : LEVELS[shown];
  const low = rating !== null && rating < MIDDLE;
  const choices = low ? LOW_REASONS : HIGH_REASONS;

  const pick = (index) => {
    if (rating !== null && index < MIDDLE !== rating < MIDDLE) {
      setReasons([]);
    }
    setRating(index);
  };

  const onKeyDown = (event, i) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      event.key
    ];
    if (step) {
      event.preventDefault();
      const next = (i + step + LEVELS.length) % LEVELS.length;
      buttons.current[next]?.focus();
      pick(next);
    }
  };

  const toggle = (reason) =>
    setReasons((all) =>
      all.includes(reason) ? all.filter((r) => r !== reason) : [...all, reason]
    );

  const reset = () => {
    setRating(null);
    setPreview(null);
    setReasons([]);
    setNote("");
    setSent(false);
  };

  const focusable = rating ?? MIDDLE;

  return (
    <MotionConfig reducedMotion="user">
      <div className={join("hr-card", sent && "is-sent", className)}>
        <div className="hr-head">
          <Face level={level} look={shown - MIDDLE} sent={sent} />
          <div className="hr-question-wrap">
            <motion.p
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              className="hr-question"
              initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
              key={sent ? "sent" : "ask"}
              transition={{ duration: 0.18, ease: EASE_OUT }}
            >
              {sent ? t("feedback.thanks") : prompt}
            </motion.p>
          </div>
          <div className="hr-sub-wrap">
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 4 }}
              key={sent ? "sent" : level.key}
              transition={{ duration: 0.14, ease: EASE_OUT }}
            >
              {sent ? t("feedback.thanksSub") : levelLabel(level)}
            </motion.p>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {!sent && (
            <motion.div
              animate={{ height: "auto", opacity: 1 }}
              className="hr-collapse"
              exit={{
                height: 0,
                opacity: 0,
                transition: {
                  height: { duration: 0.3, ease: EASE_OUT },
                  opacity: { duration: 0.15 },
                },
              }}
              initial={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <div
                aria-label={prompt}
                className="hr-faces"
                onPointerLeave={() => setPreview(null)}
                role="radiogroup"
              >
                {LEVELS.map((l, i) => {
                  const selected = rating === i;
                  return (
                    <button
                      aria-checked={selected}
                      aria-label={levelLabel(l)}
                      className={join("hr-face-btn", selected && "is-selected")}
                      key={l.key}
                      onBlur={() => setPreview(null)}
                      onClick={() => pick(i)}
                      onFocus={() => setPreview(i)}
                      onKeyDown={(event) => onKeyDown(event, i)}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setPreview(i);
                      }}
                      ref={(el) => {
                        buttons.current[i] = el;
                      }}
                      role="radio"
                      tabIndex={i === focusable ? 0 : -1}
                      type="button"
                    >
                      {selected && (
                        <motion.span
                          aria-hidden="true"
                          className="hr-pill"
                          layoutId={`${uid}-picked`}
                          style={{
                            backgroundColor: l.color,
                            transition: "background-color 200ms ease-out",
                          }}
                          transition={SLIDE}
                        />
                      )}
                      <MiniFace bend={l.mouth} />
                    </button>
                  );
                })}
              </div>

              <AnimatePresence initial={false}>
                {rating !== null && (
                  <motion.div
                    animate={{ height: "auto", opacity: 1 }}
                    className="hr-collapse"
                    exit={{ height: 0, opacity: 0 }}
                    initial={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { duration: 0.3, ease: EASE_OUT },
                      opacity: { duration: 0.2, delay: 0.05 },
                    }}
                  >
                    <div className="hr-reasons-head">
                      <motion.p
                        animate={{ opacity: 1, y: 0 }}
                        initial={{ opacity: 0, y: 4 }}
                        key={low ? "low" : "high"}
                        transition={{ duration: 0.18, ease: EASE_OUT }}
                      >
                        {low ? t("feedback.whyLow") : t("feedback.whyHigh")}
                      </motion.p>
                    </div>
                    <motion.div
                      animate="shown"
                      className="hr-chips"
                      initial="hidden"
                      key={low ? "low" : "high"}
                      transition={{ staggerChildren: 0.035 }}
                    >
                      {choices.map((reason) => (
                        <Chip
                          key={reason}
                          on={reasons.includes(reason)}
                          onClick={() => toggle(reason)}
                          label={t(`feedback.reasons.${reason}`)}
                        />
                      ))}
                    </motion.div>
                    <textarea
                      aria-label={t("feedback.note")}
                      className="hr-note"
                      onChange={(event) => setNote(event.target.value)}
                      placeholder={t("feedback.note")}
                      value={note}
                    />
                    <button
                      className="hr-send"
                      onClick={() => {
                        setPreview(null);
                        setSent(true);
                        onSubmit?.({
                          rating: rating + 1,
                          reasons: reasons.map((reason) =>
                            t(`feedback.reasons.${reason}`)
                          ),
                          note,
                        });
                      }}
                      type="button"
                    >
                      {t("feedback.send")}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {sent && (
            <motion.button
              animate={{ opacity: 1 }}
              className="hr-again"
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              initial={{ opacity: 0 }}
              onClick={reset}
              transition={{ duration: 0.2, delay: 0.3 }}
              type="button"
            >
              {t("feedback.change")}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

const CHIP = {
  hidden: { opacity: 0, y: 4, filter: "blur(2px)" },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.22, ease: EASE_OUT },
  },
};

function Chip({ label, on, onClick }) {
  return (
    <motion.button
      aria-pressed={on}
      className={join("hr-chip", on && "is-on")}
      layout
      onClick={onClick}
      transition={{ layout: { type: "spring", stiffness: 500, damping: 40 } }}
      type="button"
      variants={CHIP}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {on && (
          <motion.span
            animate={{ opacity: 1, scale: 1 }}
            className="hr-chip-check"
            exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.1 } }}
            initial={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <CheckIcon />
          </motion.span>
        )}
      </AnimatePresence>
      <motion.span layout="position">{label}</motion.span>
    </motion.button>
  );
}

const mouthPath = (bend) => `M33 64 Q50 ${64 + bend} 67 64`;
const browPath = (side, tilt) => {
  const outer = side === -1 ? 26 : 74;
  const inner = side === -1 ? 42 : 58;
  return `M${outer} ${30 + tilt * 0.4} L${inner} ${30 - tilt}`;
};

function Face({ level, look, sent }) {
  return (
    <motion.div
      animate={sent ? { y: [0, -8, 0] } : { y: 0 }}
      className="hr-face"
      transition={
        sent ? { duration: 0.45, times: [0, 0.4, 1], ease: EASE_OUT } : FACE
      }
    >
      <motion.svg
        animate={{ rotate: look * 3 }}
        aria-hidden="true"
        className="hr-face-svg"
        initial={false}
        transition={FACE}
        viewBox="0 0 100 100"
      >
        <circle
          cx={50}
          cy={50}
          r={47}
          style={{ fill: level.color, transition: "fill 200ms ease-out" }}
        />
        <motion.g animate={{ x: look * 2.5 }} initial={false} transition={FACE}>
          {[-1, 1].map((side) => (
            <motion.path
              animate={{
                d: browPath(side, level.brow),
                opacity: level.brow ? 1 : 0,
              }}
              fill="none"
              initial={false}
              key={`brow${side}`}
              stroke="white"
              strokeLinecap="round"
              strokeWidth={4}
              transition={FACE}
            />
          ))}
          {[36, 64].map((cx) => (
            <motion.ellipse
              animate={{ ry: level.eye }}
              cx={cx}
              cy={44}
              fill="white"
              initial={false}
              key={cx}
              rx={5}
              transition={FACE}
            />
          ))}
          <motion.path
            animate={{ d: mouthPath(level.mouth) }}
            fill="none"
            initial={false}
            stroke="white"
            strokeLinecap="round"
            strokeWidth={5}
            transition={FACE}
          />
        </motion.g>
      </motion.svg>
    </motion.div>
  );
}

function MiniFace({ bend }) {
  return (
    <svg aria-hidden="true" className="hr-mini-face" fill="none" viewBox="0 0 24 24">
      <circle cx={8.5} cy={9} fill="currentColor" r={1.8} />
      <circle cx={15.5} cy={9} fill="currentColor" r={1.8} />
      <path
        d={`M7 15 Q12 ${15 + bend * 0.35} 17 15`}
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth={2.4}
      />
    </svg>
  );
}
