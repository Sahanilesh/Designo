"use client";

import React, { useState } from "react";
import { initialExams } from "@/data/attendance";
import { Exam } from "@/types";
import {
  GraduationCap,
  Clock,
  Award,
  CheckCircle2,
  AlertCircle,
  Play,
  X,
  HelpCircle,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

const mockQuizQuestions = [
  {
    q: "Which research method is best suited for understanding user emotional pain points and motivations?",
    options: [
      "Unmoderated A/B Testing",
      "Semi-Structured 1-on-1 Qualitative Interviews",
      "Google Analytics Traffic Heatmap",
      "Automated Lighthouse Performance Audit",
    ],
    answerIndex: 1,
  },
  {
    q: "What is the minimum WCAG AA contrast ratio required for normal body text on a web interface?",
    options: ["2.5:1", "3.0:1", "4.5:1", "7.0:1"],
    answerIndex: 2,
  },
  {
    q: "In modern design systems, what does token aliasing allow teams to do?",
    options: [
      "Compile React directly into Swift",
      "Reference semantic role tokens (e.g. text-primary) to primitive palette values (e.g. gray-900)",
      "Compress SVG icons into WebP formats",
      "Prevent developers from seeing CSS classes",
    ],
    answerIndex: 1,
  },
];

export default function ExamsPage() {
  const [exams, setExams] = useState<Exam[]>(initialExams);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizScoreResult, setQuizScoreResult] = useState<number | null>(null);

  const { showToast } = useToast();

  const handleSelectOption = (optIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optIndex,
    });
  };

  const handleNextOrFinish = () => {
    if (currentQuestionIndex < mockQuizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Calculate score
      let correct = 0;
      mockQuizQuestions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.answerIndex) correct++;
      });
      const scorePct = Math.round((correct / mockQuizQuestions.length) * 100);
      setQuizScoreResult(scorePct);
      showToast("Quiz Completed!", `You scored ${scorePct}% on the practice exam.`, "success");
    }
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setQuizScoreResult(null);
    setIsQuizModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-title tracking-tight font-sans">
            Exams & Certifications
          </h1>
          <p className="text-sm text-ink-muted mt-1 font-medium">
            Take module assessments, track certification milestones, and practice quizzes
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedAnswers({});
            setCurrentQuestionIndex(0);
            setQuizScoreResult(null);
            setIsQuizModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-orange flex items-center gap-2 transition-all self-start md:self-auto"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Take Practice Quiz</span>
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card">
          <span className="text-xs font-bold text-ink-muted uppercase">Assessments Passed</span>
          <p className="text-2xl font-black text-ink-title mt-1 font-sans">6 / 8</p>
          <p className="text-xs text-emerald-600 font-semibold mt-1">75% of milestone</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card">
          <span className="text-xs font-bold text-ink-muted uppercase">Certification Status</span>
          <p className="text-base font-bold text-brand-600 mt-1 font-sans">UX Specialist Candidate</p>
          <p className="text-xs text-ink-muted mt-1">2 exams remaining</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-surface-border shadow-card">
          <span className="text-xs font-bold text-ink-muted uppercase">Highest Score</span>
          <p className="text-2xl font-black text-ink-title mt-1 font-sans">98%</p>
          <p className="text-xs text-ink-muted mt-1">Design Systems Exam</p>
        </div>
      </div>

      {/* Exams List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-ink-title">Curriculum Examinations</h3>

        <div className="space-y-3">
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="bg-white rounded-3xl p-6 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-brand-50 text-brand-600 border border-brand-200 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>

                <div>
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-full text-[10px] font-bold border inline-block mb-1.5",
                      exam.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-orange-50 text-orange-700 border-orange-200"
                    )}
                  >
                    {exam.status}
                  </span>
                  <h4 className="font-bold text-base text-ink-title font-sans">
                    {exam.title}
                  </h4>
                  <p className="text-xs text-ink-muted mt-0.5">{exam.courseName}</p>

                  <div className="flex items-center gap-4 mt-2.5 text-xs text-ink-faint font-medium">
                    <span>{exam.date}</span>
                    <span>•</span>
                    <span>{exam.time}</span>
                    <span>•</span>
                    <span>{exam.duration}</span>
                    <span>•</span>
                    <span>{exam.totalQuestions} Questions</span>
                  </div>
                </div>
              </div>

              <div>
                {exam.status === "Completed" ? (
                  <div className="text-right">
                    <span className="text-xs font-bold text-ink-muted block">Score</span>
                    <span className="text-lg font-black text-emerald-600">
                      {exam.score} / {exam.totalMarks}
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setSelectedAnswers({});
                      setCurrentQuestionIndex(0);
                      setQuizScoreResult(null);
                      setIsQuizModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-orange transition-all"
                  >
                    Start Exam
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Mock Practice Quiz Modal */}
      {isQuizModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink-title/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-modal border border-surface-border w-full max-w-lg p-6 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-surface-divider">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-brand-500" />
                <h3 className="text-base font-bold text-ink-title">Practice Assessment</h3>
              </div>
              <button onClick={resetQuiz} className="p-1 text-ink-muted hover:text-ink-title">
                <X className="w-4 h-4" />
              </button>
            </div>

            {quizScoreResult === null ? (
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-ink-muted">
                  <span>Question {currentQuestionIndex + 1} of {mockQuizQuestions.length}</span>
                  <span>UX Foundations</span>
                </div>

                <div className="w-full bg-surface-muted rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-brand-500 h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${((currentQuestionIndex + 1) / mockQuizQuestions.length) * 100}%`,
                    }}
                  />
                </div>

                <p className="text-sm font-bold text-ink-title pt-2">
                  {mockQuizQuestions[currentQuestionIndex].q}
                </p>

                <div className="space-y-2 pt-2">
                  {mockQuizQuestions[currentQuestionIndex].options.map((option, optIdx) => {
                    const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(optIdx)}
                        className={cn(
                          "w-full p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all duration-150 flex items-center justify-between",
                          isSelected
                            ? "bg-brand-50 border-brand-500 text-brand-700 shadow-xs"
                            : "bg-surface-canvas border-surface-border text-ink-body hover:bg-surface-muted"
                        )}
                      >
                        <span>{option}</span>
                        <div
                          className={cn(
                            "w-4 h-4 rounded-full border flex items-center justify-center",
                            isSelected
                              ? "border-brand-500 bg-brand-500 text-white"
                              : "border-surface-border"
                          )}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 flex items-center justify-end gap-2 border-t border-surface-divider">
                  <button
                    onClick={resetQuiz}
                    className="px-4 py-2 rounded-xl border border-surface-border text-xs font-bold text-ink-muted"
                  >
                    Exit
                  </button>
                  <button
                    onClick={handleNextOrFinish}
                    disabled={selectedAnswers[currentQuestionIndex] === undefined}
                    className="px-5 py-2 rounded-xl bg-brand-500 disabled:opacity-50 text-white text-xs font-bold shadow-orange hover:bg-brand-600 transition-all"
                  >
                    {currentQuestionIndex < mockQuizQuestions.length - 1 ? "Next Question" : "Finish Quiz"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-200 shadow-xs">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ink-title">Exam Completed!</h3>
                  <p className="text-xs text-ink-muted mt-1">Your practice test score:</p>
                  <p className="text-3xl font-black text-brand-600 mt-2 font-sans">{quizScoreResult}%</p>
                </div>
                <button
                  onClick={resetQuiz}
                  className="px-6 py-2.5 rounded-xl bg-brand-500 text-white text-xs font-bold shadow-orange hover:bg-brand-600 transition-all"
                >
                  Return to Exams
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
