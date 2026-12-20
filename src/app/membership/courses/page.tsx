import { Hero } from "@/components/editorial/Hero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/editorial/SectionHeading";
import { courses } from "@/content/courses";

export const metadata = { title: "Cultivation Courses" };

export default function CoursesPage() {
  return (
    <main>
      <Hero compact kicker="Cultivation Courses" title="Introductory Education for the Modern Seed" copy="Structured coursework in reflection, ceremony, ethics and the disciplined study of fruit." image="scholars-library" />
      <Container className="py-16 lg:py-24">
        <SectionHeading kicker="Course Catalog" title="Study the Technology of Ripening" copy="Courses introduce the vocabulary, practices and ethical commitments of cultivation." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {courses.map((course) => (
            <article key={course.slug} className="border border-gold/25 bg-white p-7">
              <p className="small-caps text-gold">{course.length}</p>
              <h2 className="font-serif-display mt-3 text-2xl font-bold leading-tight text-forest-deep">{course.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{course.description}</p>
              <ol className="mt-5 space-y-2 border-t border-gold/25 pt-4 text-sm text-charcoal/80">
                {course.lessons.slice(0, 5).map((lesson, index) => <li key={lesson}>{index + 1}. {lesson}</li>)}
              </ol>
              {course.lessons.length > 5 ? <p className="mt-3 text-xs text-muted">+ {course.lessons.length - 5} additional lessons</p> : null}
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}
