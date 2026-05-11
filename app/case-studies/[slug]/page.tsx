import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExpenseMateCaseStudy from "@/components/case-study/ExpenseMateCaseStudy";
import GolanPicturesCaseStudy from "@/components/case-study/GolanPicturesCaseStudy";
import PhobjikhaResortCaseStudy from "@/components/case-study/PhobjikhaResortCaseStudy";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "golan-pictures") {
    return {
      title: "Golan Pictures Case Study | Bhutanese Media House Website",
      description:
        "A modern case study for Golan Pictures, a Bhutanese media house focused on films, documentaries, cultural storytelling, Art for People, and script development.",
      openGraph: {
        title: "Golan Pictures Case Study",
        description:
          "Cinematic media-house website case study covering brand story, featured films, founder profile, initiatives, grant, and contact flow.",
        type: "article",
        images: ["/images/golan-cover.png"],
      },
    };
  }

  if (slug === "phobjikha-resort") {
    return {
      title: "Phobjikha Resort Case Study | Hospitality Website Design",
      description:
        "A UX/UI case study for Phobjikha Resort, a hospitality website covering rooms, dining, amenities, nature activities, contact, and location experience.",
      openGraph: {
        title: "Phobjikha Resort Case Study",
        description:
          "Hospitality website case study covering research, wireframes, high-fidelity design, prototype, iterations, and impact.",
        type: "article",
        images: ["/images/phobjikha-cover.png"],
      },
    };
  }

  if (slug !== "expense-mate") {
    return {};
  }

  return {
    title: "ExpenseMate UX Case Study | Sustainable Expense Tracker",
    description:
      "A detailed UX/UI case study for ExpenseMate, a sustainable personal finance mobile app covering research, wireframes, high-fidelity design, testing, and impact.",
    openGraph: {
      title: "ExpenseMate UX Case Study",
      description:
        "Research, UX process, UI design system, prototype, iterations, and results for ExpenseMate.",
      type: "article",
      images: ["/images/expensemate-cover.png"],
    },
  };
}

export async function generateStaticParams() {
  return [
    { slug: "expense-mate" },
    { slug: "golan-pictures" },
    { slug: "phobjikha-resort" },
  ];
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "expense-mate") {
    return <ExpenseMateCaseStudy />;
  }

  if (slug === "golan-pictures") {
    return <GolanPicturesCaseStudy />;
  }

  if (slug === "phobjikha-resort") {
    return <PhobjikhaResortCaseStudy />;
  }

  notFound();
}

