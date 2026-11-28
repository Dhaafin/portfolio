"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Text from "@/components/atoms/Text";
import Input from "@/components/atoms/Input";
import Button from "@/components/atoms/Button";
import AdminEmptyState from "@/components/organism/admin/shared/AdminEmptyState";

function formatTimestamp(isoString) {
  if (!isoString) return "—";
  try {
    return new Date(isoString).toLocaleString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return isoString;
  }
}

function formatTimeOnly(isoString) {
  if (!isoString) return "";
  try {
    return new Date(isoString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return isoString;
  }
}

export default function ChatLogsViewer({ initialMessages = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSessionId, setSelectedSessionId] = useState(null);

  const closeModal = useCallback(() => setSelectedSessionId(null), []);

  useEffect(() => {
    if (!selectedSessionId) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedSessionId, closeModal]);

  const sessions = useMemo(() => {
    const groups = {};

    const sorted = [...initialMessages].sort(
      (a, b) => new Date(a.created_at) - new Date(b.created_at)
    );

    sorted.forEach((msg) => {
      if (!groups[msg.session_id]) {
        groups[msg.session_id] = {
          session_id: msg.session_id,
          email: msg.email || "Anonymous",
          messages: [],
          created_at: msg.created_at,
        };
      }
      groups[msg.session_id].messages.push(msg);

      if (
        new Date(msg.created_at) > new Date(groups[msg.session_id].created_at)
      ) {
        groups[msg.session_id].created_at = msg.created_at;
      }

      if (msg.email && msg.email !== "Anonymous") {
        groups[msg.session_id].email = msg.email;
      }
    });

    return Object.values(groups).sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
  }, [initialMessages]);

  const filteredSessions = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return sessions;

    return sessions.filter((session) => {
      const matchEmail = session.email.toLowerCase().includes(query);
      const matchSession = session.session_id.toLowerCase().includes(query);
      const matchContent = session.messages.some((m) =>
        m.content.toLowerCase().includes(query)
      );
      return matchEmail || matchSession || matchContent;
    });
  }, [sessions, searchTerm]);

  const selectedSession = useMemo(() => {
    return sessions.find((s) => s.session_id === selectedSessionId) || null;
  }, [sessions, selectedSessionId]);

  return (
    <div className="flex flex-col gap-lg">
      <div className="max-w-md w-full">
        <Input
          id="chat-logs-search"
          type="text"
          label="Filter transcripts"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by email, session ID, or message..."
          trailing={
            searchTerm ? (
              <Button
                variant="tertiary"
                tone="light"
                size="sm"
                onClick={() => setSearchTerm("")}
              >
                Clear
              </Button>
            ) : null
          }
        />
      </div>

      {filteredSessions.length === 0 ? (
        <AdminEmptyState
          title={searchTerm ? "No matching transcripts" : "No chat logs yet"}
          description={
            searchTerm
              ? "Try another email address, session ID, or keyword."
              : "Visitor conversations with the portfolio assistant will appear here."
          }
        />
      ) : (
        <ul className="flex flex-col border-t border-light-outline-variant">
          {filteredSessions.map((session) => {
            const count = session.messages.length;
            const firstUserMessage = session.messages.find(
              (m) => m.role === "user"
            );

            return (
              <li
                key={session.session_id}
                className="border-b border-light-outline-variant"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSessionId(session.session_id)}
                  className="group w-full text-left grid grid-cols-1 md:grid-cols-[240px_1fr_auto] items-baseline gap-xs md:gap-lg py-md md:py-lg md:px-md md:-mx-md hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <Text
                      as="span"
                      variant="headline-sm"
                      tone="light"
                      className="truncate group-hover:underline decoration-light-outline underline-offset-4"
                    >
                      {session.email}
                    </Text>
                    <Text
                      as="span"
                      variant="body-sm"
                      tone="light-muted"
                      tabular
                      className="truncate"
                    >
                      {formatTimestamp(session.created_at)}
                    </Text>
                  </div>

                  <div className="flex flex-col gap-0.5 min-w-0">
                    {firstUserMessage && (
                      <Text
                        as="span"
                        variant="body-md"
                        tone="light"
                        className="line-clamp-1"
                      >
                        {firstUserMessage.content}
                      </Text>
                    )}
                    <Text
                      as="span"
                      variant="body-sm"
                      tone="light-muted"
                      className="truncate"
                    >
                      Session {session.session_id}
                    </Text>
                  </div>

                  <Text
                    as="span"
                    variant="body-sm"
                    tone="light-muted"
                    tabular
                    className="md:text-right shrink-0 group-hover:text-light-on-surface transition-colors duration-150 ease-link-hover"
                  >
                    {count} {count === 1 ? "message" : "messages"} →
                  </Text>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <AnimatePresence>
        {selectedSession && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="transcript-dialog-title"
            className="fixed inset-0 z-[110] flex items-center justify-center p-md sm:p-lg md:p-xl"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              onClick={closeModal}
              aria-hidden="true"
              className="absolute inset-0 bg-dark-surface/75"
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="relative z-10 w-full max-w-2xl h-[80vh] bg-light-surface text-light-on-surface border border-light-outline-variant rounded-none flex flex-col overflow-hidden"
            >
              <div className="px-lg py-md border-b border-light-outline-variant flex items-start justify-between gap-md shrink-0">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <Text
                    as="h2"
                    id="transcript-dialog-title"
                    variant="headline-sm"
                    tone="light"
                    className="truncate"
                  >
                    {selectedSession.email}
                  </Text>
                  <Text
                    as="p"
                    variant="body-sm"
                    tone="light-muted"
                    tabular
                    className="truncate"
                  >
                    Session {selectedSession.session_id} ·{" "}
                    {formatTimestamp(selectedSession.created_at)}
                  </Text>
                </div>

                <Button
                  variant="tertiary"
                  tone="light"
                  onClick={closeModal}
                  className="shrink-0"
                >
                  Close
                </Button>
              </div>

              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto px-lg py-lg flex flex-col gap-md"
              >
                {selectedSession.messages.map((msg, idx) => {
                  const isUser = msg.role === "user";
                  return (
                    <div
                      key={msg.id ?? idx}
                      className={[
                        "flex flex-col max-w-[85%] gap-xs",
                        isUser
                          ? "self-end items-end"
                          : "self-start items-start",
                      ].join(" ")}
                    >
                      <div
                        className={[
                          "px-md py-sm rounded-none",
                          isUser
                            ? "bg-dark-surface text-dark-on-surface"
                            : "bg-light-surface-container-low border border-light-outline-variant text-light-on-surface",
                        ].join(" ")}
                      >
                        <Text
                          as="p"
                          variant="body-sm"
                          tone={isUser ? "dark" : "light"}
                          className="whitespace-pre-wrap"
                        >
                          {msg.content}
                        </Text>
                      </div>
                      <Text
                        as="span"
                        variant="body-sm"
                        tone="light-muted"
                        tabular
                      >
                        {isUser ? "Visitor" : "Assistant"} ·{" "}
                        {formatTimeOnly(msg.created_at)}
                      </Text>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
