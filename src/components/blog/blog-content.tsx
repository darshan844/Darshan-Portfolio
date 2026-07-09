"use client";

import ReactMarkdown from "react-markdown";

interface Props {
  content: string;
}

export function BlogContent({ content }: Props) {
  return <ReactMarkdown>{content}</ReactMarkdown>;
}
