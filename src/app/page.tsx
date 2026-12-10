import React from "react";
import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { AboutPreview } from "@/components/home/AboutPreview";
import { Skills } from "@/components/home/Skills";
import { Education } from "@/components/home/Education";
import { LatestPosts } from "@/components/home/LatestPosts";
import { ContactCTA } from "@/components/home/ContactCTA";
import { StackingSection } from "@/components/ui/StackingSection";
import { getAllBlogPosts } from "@/lib/blog";

export default function HomePage() {
  const posts = getAllBlogPosts();

  return (
    <div className="flex flex-col">
      <StackingSection index={0}>
        <Hero />
      </StackingSection>
      <StackingSection index={1}>
        <AboutPreview />
      </StackingSection>
      <StackingSection index={2}>
        <Skills />
      </StackingSection>
      <StackingSection index={3}>
        <Education />
      </StackingSection>
      <StackingSection index={4}>
        <FeaturedProjects />
      </StackingSection>
      {posts.length > 0 && (
        <StackingSection index={5}>
          <LatestPosts posts={posts} />
        </StackingSection>
      )}
      <StackingSection index={6}>
        <ContactCTA />
      </StackingSection>
    </div>
  );
}
