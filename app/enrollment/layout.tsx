import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "On-line заявка",
  description:
    "Оставьте заявку в детский сад «ТоптыжкА» — мы свяжемся с вами, расскажем о группах и ответим на все вопросы.",
};

export default function EnrollmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
